import { MongoClient } from "mongodb";
import { mongoUri } from "@/lib/server-env";

const globalForMongo = globalThis as typeof globalThis & {
  vytalixMongo?: Promise<MongoClient>;
};

async function client() {
  if (!globalForMongo.vytalixMongo) {
    const mongo = new MongoClient(mongoUri(), { serverSelectionTimeoutMS: 12000 });
    globalForMongo.vytalixMongo = mongo.connect().catch((error) => {
      globalForMongo.vytalixMongo = undefined;
      throw error;
    });
  }
  return globalForMongo.vytalixMongo;
}

export async function careersCollection() {
  const mongo = await client();
  return mongo.db().collection("careers_employee_data");
}

export async function demoRequestsCollection() {
  const mongo = await client();
  return mongo.db().collection("demo_requests");
}

export async function ticketsCollection() {
  const mongo = await client();
  const db = mongo.db();
  const name = "device_tickets";
  const existing = await db.listCollections({ name }, { nameOnly: true }).toArray();
  if (existing.length === 0) await db.createCollection(name);
  return db.collection(name);
}
