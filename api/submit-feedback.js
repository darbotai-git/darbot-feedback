const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://darbotBotUser:DAAu4vKUThdanJAl@darbotai.wyvmlop.mongodb.net/?retryWrites=true&w=majority&appName=DarBotAI";
const client = new MongoClient(uri);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        await client.connect();
        const database = client.db('darbotAI');
        const collection = database.collection('feedbacks');

        const feedback = req.body;
        const result = await collection.insertOne(feedback);

        res.status(200).json({ success: true, insertedId: result.insertedId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    } finally {
        await client.close();
    }
}
