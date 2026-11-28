
const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: [true, 'Service or provider name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Hardware Repair',
        'Network & Wi-Fi',
        'Cybersecurity Audit',
        'OS & Malware Removal',
        'Cloud & DevOps',
        'General IT Support'
      ]
    },
    providerName: {
      type: String,
      required: [true, 'Provider or technician name is required'],
      trim: true
    },
    location: {
      type: String,
      required: [true, 'Location or service area is required'],
      trim: true
    },
    hourlyRate: {
      type: Number,
      required: [true, 'Hourly rate is required'],
      min: 0
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true
    },
    availability: {
      type: String,
      enum: ['Available', 'Limited', 'Booked'],
      default: 'Available'
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
      trim: true
    }
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true
  }
);

module.exports = mongoose.model('Listing', listingSchema);