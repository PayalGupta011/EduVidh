/**
 * SOFTONEXA - Inquiry Model (Lead Capture & Contact Form Submissions)
 */

import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [80, 'Full name cannot exceed 80 characters']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please provide a valid email address'
      ]
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^[6-9]\d{9}$/,
        'Please enter a valid 10-digit Indian mobile number'
      ]
    },
    service: {
      type: String,
      required: [true, 'Please select a service'],
      trim: true,
      default: 'Website Development'
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1000, 'Project details cannot exceed 1000 characters'],
      default: ''
    },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'archived'],
      default: 'new',
      index: true
    },
    replyNote: {
      type: String,
      trim: true,
      default: ''
    },
    source: {
      type: String,
      enum: ['lead_popup', 'contact_page', 'footer_cta', 'api'],
      default: 'lead_popup'
    },
    ipAddress: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

// Index for search queries
inquirySchema.index({ fullName: 'text', email: 'text', phone: 'text' })

const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema)
export default Inquiry

