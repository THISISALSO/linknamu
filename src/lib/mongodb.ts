import { MongoClient } from "mongodb";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드나 서버리스 환경에서 연결이 계속 새로 생기지 않도록 재사용합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

function clicks(client: MongoClient) {
  return client.db(DB_NAME).collection<ClickDoc>("clicks");
}

/**
 * 주어진 링크들의 현재 클릭 수를 한 번의 조회로 가져옵니다.
 * 기록이 없는 링크는 0 으로 채웁니다. MONGODB_URI 가 없으면 모두 0 입니다.
 */
export async function getClickCounts(
  linkIds: string[],
): Promise<Record<string, number>> {
  const counts = Object.fromEntries(linkIds.map((id) => [id, 0]));

  const clientPromise = getClient();
  if (!clientPromise) return counts;

  const client = await clientPromise;
  const docs = await clicks(client)
    .find({ _id: { $in: linkIds } }, { projection: { count: 1 } })
    .toArray();

  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

/** 링크 클릭 수를 1 올립니다. MONGODB_URI 가 없으면 아무것도 하지 않습니다. */
export async function incrementClick(linkId: string): Promise<void> {
  const clientPromise = getClient();
  if (!clientPromise) {
    console.warn("MONGODB_URI 가 설정되지 않아 클릭 수를 저장하지 않습니다.");
    return;
  }

  const client = await clientPromise;
  await clicks(client).updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
