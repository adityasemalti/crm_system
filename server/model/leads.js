import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  status: { type: String, enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'], default: 'New' },
  value: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
