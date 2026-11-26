/**
 * SOFTONEXA - Settings Controller
 */

import Setting from '../models/Setting.js'
import { sendResponse, sendError } from '../utils/apiResponse.js'

export const getSettings = async (req, res, next) => {
  try {
    const { category } = req.query
    const query = category ? { category } : {}
    const settings = await Setting.find(query)
    return sendResponse(res, 200, { data: settings })
  } catch (error) {
    next(error)
  }
}

export const updateSetting = async (req, res, next) => {
  try {
    const { key } = req.params
    const { value, description } = req.body

    const setting = await Setting.findOneAndUpdate(
      { key },
      { value, ...(description ? { description } : {}) },
      { new: true, upsert: true }
    )

    return sendResponse(res, 200, {
      message: 'Setting updated successfully.',
      data: setting
    })
  } catch (error) {
    next(error)
  }
}

