/**
 * SOFTONEXA - Service Model
 */

import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    longDescription: {
      type: String,
      trim: true,
      default: ''
    },
    icon: {
      type: String,
      default: 'Code'
    },
    features: [
      {
        type: String,
        trim: true
      }
    ],
    deliverables: [
      {
        type: String,
        trim: true
      }
    ],
    technologies: [
      {
        type: String,
        trim: true
      }
    ],
    badge: {
      type: String,
      trim: true,
      default: ''
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
      index: true
    }
  },
  {
    timestamps: true
  }
)

const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema)
export default Service

