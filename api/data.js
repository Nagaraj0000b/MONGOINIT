// api/data.js
import { MongoClient } from 'mongodb';

// Cache the connection to prevent "Cold Start" delays
let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  cachedClient = client;
  return client;
}

export default async function handler(req, res) {
  try {
    const client = await connectToDatabase();
    const db = client.db("your_database_name");
    const collection = db.collection(req.body.collection);

    // Basic "Find" logic to mimic the old Data API
    if (req.method === 'POST') {
      const data = await collection.find(req.body.filter || {}).toArray();
      return res.status(200).json(data);
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}