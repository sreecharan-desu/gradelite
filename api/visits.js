const mongoose = require('mongoose');

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

async function dbConnect() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

const counterSchema = new mongoose.Schema({
  _id: String,
  visitors: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
});

const Counter = mongoose.models.Counter || mongoose.model('Counter', counterSchema);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (!process.env.MONGODB_URI) {
    return res.status(503).json({ error: 'Counter not configured' });
  }

  try {
    await dbConnect();

    let doc;
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const inc = { views: 1 };
      if (body.newVisitor === true) inc.visitors = 1;
      doc = await Counter.findOneAndUpdate(
        { _id: 'site' },
        { $inc: inc },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).lean();
    } else if (req.method === 'GET') {
      doc = await Counter.findById('site').lean();
    } else {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }

    res.status(200).json({ visitors: doc?.visitors || 0, views: doc?.views || 0 });
  } catch (error) {
    console.error('Visit counter error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
