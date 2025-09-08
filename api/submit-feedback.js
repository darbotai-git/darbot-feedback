import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await client.connect();
    const db = client.db("darbotAI");
    const collection = db.collection("feedbacks");

    const feedback = {
      type: req.body.type || "",
      dateOfVisit: req.body.dateOfVisit || "",
      location: req.body.location || "",
      message: req.body.message || "",
      name: req.body.name || "",
      contact: {
        email: req.body.contact?.email || "",
        mobile: req.body.contact?.mobile || ""
      },
      membership: req.body.membership || "",
      pdpaConsent: req.body.pdpaConsent || "",
      marketingConsent: req.body.marketingConsent || "",
      submittedAt: req.body.submittedAt || new Date().toISOString()
    };

    const result = await collection.insertOne(feedback);
    res.status(200).json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await client.close();
  }
}
