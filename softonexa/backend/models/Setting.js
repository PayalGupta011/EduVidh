/**
 * SOFTONEXA - System & Site Settings Model
 */

import mongoose from 'mongoose'

const settingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    category: {
      type: String,
      enum: ['general', 'contact', 'seo', 'social', 'theme'],
      default: 'general'
    },
    description: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

const Setting = mongoose.models.Setting || mongoose.model('Setting', settingSchema)
export default Setting

