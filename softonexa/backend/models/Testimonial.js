/**
 * SOFTONEXA - Testimonial Model
 */

import mongoose from 'mongoose'

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5
    },
    avatar: {
      type: String,
      default: ''
    },
    verified: {
      type: Boolean,
      default: true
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

const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema)
export default Testimonial

