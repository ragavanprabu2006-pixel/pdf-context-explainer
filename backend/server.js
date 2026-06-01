import express from 'express'
import multer from 'multer'
import cors from 'cors'
import axios from 'axios'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5001
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5000'

// Middleware
app.use(cors())
app.use(express.json())

// Create uploads directory
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + '.pdf')
  }
})

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF files allowed'), false)
    }
  }
})

// Routes

app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend running', timestamp: new Date() })
})

app.post('/api/pdf/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const filePath = req.file.path

    try {
      const aiResponse = await axios.post(`${AI_SERVICE_URL}/extract-pdf`, {
        filePath: filePath
      }, { timeout: 30000 })

      res.json({
        success: true,
        filename: req.file.filename,
        text: aiResponse.data.text || 'PDF uploaded successfully',
        pages: aiResponse.data.pages || 1
      })
    } catch (aiError) {
      res.json({
        success: true,
        filename: req.file.filename,
        text: 'PDF uploaded. AI service may be offline.',
        pages: 1
      })
    }

  } catch (error) {
    res.status(500).json({ message: 'Upload error', error: error.message })
  }
})

app.post('/api/explain', async (req, res) => {
  try {
    const { text } = req.body
    if (!text) {
      return res.status(400).json({ message: 'No text provided' })
    }

    const aiResponse = await axios.post(`${AI_SERVICE_URL}/explain`, {
      text: text.substring(0, 2000)
    }, { timeout: 30000 })

    res.json({
      success: true,
      explanation: aiResponse.data.explanation || aiResponse.data.result
    })

  } catch (error) {
    res.status(500).json({ message: 'Explanation error', error: error.message })
  }
})

app.post('/api/tts', async (req, res) => {
  try {
    const { text } = req.body
    if (!text) {
      return res.status(400).json({ message: 'No text provided' })
    }

    const ttsResponse = await axios.post(`${AI_SERVICE_URL}/tts`, {
      text: text.substring(0, 1000)
    }, { responseType: 'arraybuffer', timeout: 30000 })

    res.setHeader('Content-Type', 'audio/mpeg')
    res.send(ttsResponse.data)

  } catch (error) {
    res.status(500).json({ message: 'TTS error', error: error.message })
  }
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: 'File upload error' })
  }
  res.status(500).json({ message: 'Server error' })
})

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`)
  console.log(`📡 AI Service: ${AI_SERVICE_URL}`)
})