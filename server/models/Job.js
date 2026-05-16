const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
  },
  shopName: {
    type: String,
    required: [true, 'Shop name is required'],
    trim: true,
  },
  salary: {
    type: String,
    required: [true, 'Salary is required'],
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
  },
  latitude: {
    type: Number,
  },
  longitude: {
    type: Number,
  },
  timing: {
    type: String,
  },
  type: {
    type: String,
    enum: ['partTime', 'fullTime'],
    default: 'fullTime',
  },
  description: {
    type: String,
  },
  ageRequirement: {
    type: String,
  },
  experience: {
    type: String,
  },
  images: {
    type: [String],
    default: [],
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  verified: {
    type: Boolean,
    default: false,
  },
  hiringStatus: {
    type: String,
    enum: ['open', 'closed'],
    default: 'open',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Job', jobSchema);