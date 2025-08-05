import { Schema } from 'mongoose';

export const LocalSchema = new Schema({
  name: String,
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
