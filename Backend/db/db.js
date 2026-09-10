import { MongoClient } from "mongodb";
import { required } from "../config.js";
export const client = new MongoClient(required("MONGODB_URI"));
export async function connect() {
    try { await client.connect(); }
    catch { throw new Error("MongoDB connection failed; check configuration and database availability"); }
}
