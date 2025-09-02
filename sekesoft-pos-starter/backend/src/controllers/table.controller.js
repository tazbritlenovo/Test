import Table from '../models/Table.js';

export const listTables = async (req, res) => {
  const items = await Table.find().sort({ name: 1 });
  res.json(items);
};

export const upsertTable = async (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const t = id ? await Table.findByIdAndUpdate(id, body, { new: true }) : await Table.create(body);
  res.json(t);
};
