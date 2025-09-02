import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Table from './models/Table.js';

dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Seeding...');

  await User.deleteMany({});
  await Product.deleteMany({});
  await Table.deleteMany({});

  const adminPin = await bcrypt.hash('1111', 10);
  const waiterPin = await bcrypt.hash('2222', 10);

  await User.insertMany([
    { name: 'Admin', pin: adminPin, role: 'admin' },
    { name: 'Waiter', pin: waiterPin, role: 'waiter' },
  ]);

  await Product.insertMany([
    { name: 'Espresso', category: 'Kafe', price: 100 },
    { name: 'Cappuccino', category: 'Kafe', price: 150 },
    { name: 'Croissant', category: 'Pastiçeri', price: 120 }
  ]);

  await Table.insertMany([
    { name: 'T1', seats: 2 },
    { name: 'T2', seats: 4 },
    { name: 'T3', seats: 4 },
    { name: 'T4', seats: 6 }
  ]);

  console.log('Done.');
  await mongoose.disconnect();
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
