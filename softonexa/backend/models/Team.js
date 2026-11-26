/**
 * SOFTONEXA - Team Model
 */

import mongoose from 'mongoose'

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Team member name is required'],
      trim: true
    },
    role: {
      type: String,
      required: [true, 'Role/designation is required'],
      trim: true
    },
    department: {
      type: String,
      required: true,
      trim: true,
      default: 'Leadership & Architecture'
    },
    bio: {
      type: String,
      trim: true,
      default: ''
    },
    avatar: {
      type: String,
      default: ''
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: ''
    },
    socials: {
      linkedin: { type: String, trim: true, default: '' },
      github: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
      whatsapp: { type: String, trim: true, default: '' },
      dribbble: { type: String, trim: true, default: '' }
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

const Team = mongoose.models.Team || mongoose.model('Team', teamSchema)
export default Team

