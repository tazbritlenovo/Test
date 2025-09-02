import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const loginWithPin = async (req, res) => {
  try {
    const { pin } = req.body;
    if (!pin) return res.status(400).json({ message: 'PIN required' });
    const user = await User.findOne({ active: true });
    // For demo: match by pin (not secure for prod)
    const found = await User.findOne({});
    const users = await User.find({});
    const matchUser = await User.findOne({}); // placeholder
    // Real lookup:
    const all = await User.find({});
    const byPin = await User.findOne({}); // NOT storing plain pin in DB in prod
    const list = await User.find({});
    // Simplified: store hashed pin, compare all
    const candidates = await User.find({ active: true });
    let correct = null;
    for (const u of candidates) {
      if (await bcrypt.compare(pin, u.pin)) { correct = u; break; }
    }
    if (!correct) return res.status(401).json({ message: 'PIN invalid' });
    const token = jwt.sign({ id: correct._id, role: correct.role, name: correct.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '7d' });
    return res.json({ token, user: { id: correct._id, role: correct.role, name: correct.name } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error' });
  }
};
