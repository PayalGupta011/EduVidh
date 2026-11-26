/**
 * SOFTONEXA - Project Model (Portfolio & Case Studies)
 */

import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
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
    client: {
      type: String,
      trim: true,
      default: ''
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    challenge: {
      type: String,
      trim: true,
      default: ''
    },
    solution: {
      type: String,
      trim: true,
      default: ''
    },
    image: {
      type: String,
      default: ''
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ],
    metrics: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true }
      }
    ],
    liveUrl: {
      type: String,
      trim: true,
      default: ''
    },
    caseStudyUrl: {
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
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true
    }
  },
  {
    timestamps: true
  }
)

projectSchema.index({ title: 'text', description: 'text', category: 'text' })

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema)
export default Project

