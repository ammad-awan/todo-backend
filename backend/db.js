import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(
  process.env.CONNECTING_STRING
);

export const db = client.connect().then(() => {
  console.log("MongoDB connected successfully");
  return client.db("TodoList_Backend");
});
