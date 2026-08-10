import { Client, Databases, Query, ID } from "node-appwrite";

/**
 * Server-only Appwrite client. Uses the API key, so this file must never be
 * imported from a Client Component — it's used exclusively inside the
 * /api/waitlist route handler, which runs on the server.
 */
function getClient() {
  const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;

  if (!endpoint || !projectId || !apiKey) {
    throw new Error(
      "Missing Appwrite environment variables. Check NEXT_PUBLIC_APPWRITE_ENDPOINT, NEXT_PUBLIC_APPWRITE_PROJECT_ID, and APPWRITE_API_KEY."
    );
  }

  return new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey);
}

export type WaitlistEntry = {
  $id: string;
  email: string;
  referredBy: string | null;
  referralCode: string;
  queuePosition: number;
  createdAt: string;
};

const DATABASE_ID = () => {
  const id = process.env.APPWRITE_DATABASE_ID;
  if (!id) throw new Error("Missing APPWRITE_DATABASE_ID env var.");
  return id;
};

const COLLECTION_ID = () => {
  const id = process.env.APPWRITE_WAITLIST_COLLECTION_ID;
  if (!id) throw new Error("Missing APPWRITE_WAITLIST_COLLECTION_ID env var.");
  return id;
};

/** Generates a short, URL-safe referral code. */
function generateReferralCode(): string {
  return Math.random().toString(36).slice(2, 8);
}

/** Returns the existing entry for an email, or null if not found. */
export async function findByEmail(email: string) {
  const client = getClient();
  const databases = new Databases(client);
  const result = await databases.listDocuments(DATABASE_ID(), COLLECTION_ID(), [
    Query.equal("email", email.toLowerCase().trim()),
    Query.limit(1),
  ]);
  return (result.documents[0] as unknown as WaitlistEntry) ?? null;
}

/** Returns the entry matching a referral code, or null if not found. */
export async function findByReferralCode(code: string) {
  const client = getClient();
  const databases = new Databases(client);
  const result = await databases.listDocuments(DATABASE_ID(), COLLECTION_ID(), [
    Query.equal("referralCode", code),
    Query.limit(1),
  ]);
  return (result.documents[0] as unknown as WaitlistEntry) ?? null;
}

/** Total number of people currently on the waitlist. */
export async function getWaitlistCount(): Promise<number> {
  const client = getClient();
  const databases = new Databases(client);
  const result = await databases.listDocuments(DATABASE_ID(), COLLECTION_ID(), [
    Query.limit(1),
  ]);
  return result.total;
}

/**
 * Creates a new waitlist entry. Queue position is assigned as
 * (current total + 1) at creation time — simple and good enough for a
 * waitlist; it does not need to be perfectly race-condition-proof at
 * launch-week volumes, but note the caveat in the README if you expect
 * very high concurrent signup bursts.
 */
export async function createWaitlistEntry(
  email: string,
  referredByCode: string | null
) {
  const client = getClient();
  const databases = new Databases(client);

  const normalizedEmail = email.toLowerCase().trim();
  const currentCount = await getWaitlistCount();

  const doc = await databases.createDocument(
    DATABASE_ID(),
    COLLECTION_ID(),
    ID.unique(),
    {
      email: normalizedEmail,
      referredBy: referredByCode ?? null,
      referralCode: generateReferralCode(),
      queuePosition: currentCount + 1,
      createdAt: new Date().toISOString(),
    }
  );

  return doc as unknown as WaitlistEntry;
}

/**
 * Moves a referrer up the queue by decrementing their queue position by
 * one (floored at 1), called whenever someone signs up using their
 * referral link.
 */
export async function bumpReferrerPosition(referrerEmail: string) {
  const client = getClient();
  const databases = new Databases(client);
  const referrer = await findByEmail(referrerEmail);
  if (!referrer) return;

  const newPosition = Math.max(1, referrer.queuePosition - 1);
  await databases.updateDocument(DATABASE_ID(), COLLECTION_ID(), referrer.$id, {
    queuePosition: newPosition,
  });
}
