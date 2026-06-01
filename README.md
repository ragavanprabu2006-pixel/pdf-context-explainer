# 📚 PDF Context Explainer & Joke Generator

A comprehensive collection of full-stack applications built with React, Node.js, and Python.

## 🎯 Projects in This Repository

### 1. 📄 **PDF Reader with Voice AI** 
Reads PDF files and explains content using AI with voice narration!

**Features:**
- 📄 Upload and extract text from PDFs
- 🤖 AI-powered explanations (Hugging Face)
- 🎤 Voice narration (Text-to-Speech)
- 📝 Extracted text display
- 📥 Download explanations
- ⚡ Real-time processing

**Tech Stack:** React + Vite + Tailwind | Express.js | Python + Flask | Hugging Face

**Quick Start:**
```bash
# Terminal 1 - Frontend
cd pdf-context-explainer/frontend
npm install && npm run dev

# Terminal 2 - Backend
cd pdf-context-explainer/backend
npm install && npm start

# Terminal 3 - AI Service
cd pdf-context-explainer/ai-service
python -m venv venv && venv\Scripts\activate
pip install -r requirements.txt && python app.py
```

Open: http://localhost:5173

---

### 2. 😂 **Random Joke Generator**
Get random jokes from JokeAPI with categories, copy, and history!

**Features:**
- 🎭 Random joke generator
- 📂 7+ joke categories
- 📋 Copy jokes to clipboard
- 📜 Joke history (last 10)
- 💾 Smart caching (5-min)
- 🎨 Beautiful animated UI
- ⚡ Ultra-fast performance

**Tech Stack:** React + Vite + Tailwind | Express.js | JokeAPI v2

**Quick Start:**
```bash
# Terminal 1 - Frontend
cd joke-generator/frontend
npm install && npm run dev

# Terminal 2 - Backend
cd joke-generator/backend
npm install && npm start
```

Open: http://localhost:5174

---

## 📋 Prerequisites

- ✅ Node.js v24.16.0
- ✅ npm v11.13.0
- ✅ Python 3.14.0
- ✅ Git

## 🚀 Getting Started

### **Project 1: PDF Reader with Voice AI**

```bash
# Step 1: Frontend
cd pdf-context-explainer/frontend
npm install
npm run dev
# Output: http://localhost:5173

# Step 2: Backend (new terminal)
cd pdf-context-explainer/backend
npm install
npm start
# Output: http://localhost:5001

# Step 3: AI Service (new terminal)
cd pdf-context-explainer/ai-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
# Output: http://localhost:5000
```

### **Project 2: Joke Generator**

```bash
# Step 1: Frontend
cd joke-generator/frontend
npm install
npm run dev
# Output: http://localhost:5174

# Step 2: Backend (new terminal)
cd joke-generator/backend
npm install
npm start
# Output: http://localhost:5002
```

## 🔌 API Endpoints

### PDF Reader Backend (5001)
- `POST /api/pdf/upload` - Upload and extract PDF
- `POST /api/explain` - Get AI explanation
- `POST /api/tts` - Convert to speech
- `GET /api/health` - Health check

### PDF Reader AI Service (5000)
- `POST /explain` - AI explanation
- `POST /tts` - Text-to-speech
- `POST /summarize` - Summarize text
- `GET /health` - Health check

### Joke Generator Backend (5002)
- `GET /api/joke` - Get joke (by category)
- `GET /api/random-joke` - Random joke
- `GET /api/categories` - List categories
- `GET /api/search?q=keyword` - Search jokes
- `GET /api/health` - Health check

## 📁 Repository Structure

```
pdf-context-explainer/
├── pdf-context-explainer/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── App.jsx
│   │   │   └── main.jsx
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── backend/
│   │   ├── server.js
│   │   ├── package.json
│   │   └── .env
│   ├── ai-service/
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   └── .env
│   └── README.md
│
├── joke-generator/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── App.jsx
│   │   │   └── main.jsx
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── backend/
│   │   ├── server.js
│   │   ├── package.json
│   │   └── .env
│   ├── README.md
│   └── SETUP.md
│
└── README.md (this file)
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Windows:
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5001
kill -9 <PID>
```

### Dependencies Not Installing

```bash
npm cache clean --force
npm install
```

### Python Virtual Environment Issues

```bash
cd ai-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### CORS Errors

Ensure all services are running on correct ports:
- Frontend: 5173 or 5174
- Backend: 5001 or 5002
- AI Service: 5000

## 🎨 Features Comparison

| Feature | PDF Reader | Joke Generator |
|---------|-----------|-----------------|
| Frontend | React + Vite | React + Vite |
| Backend | Express | Express |
| AI/API | Hugging Face + TTS | JokeAPI |
| Categories | N/A | 7+ types |
| Caching | N/A | 5-min cache |
| History | N/A | Last 10 |
| Export | Download MP3 | Copy to clipboard |

## 📚 External APIs

### PDF Reader
- **Hugging Face** - AI explanations (free)
- **pyttsx3** - Offline text-to-speech
- **pdfplumber** - PDF text extraction

### Joke Generator
- **JokeAPI v2** - Random jokes (free, no auth)

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Upload dist/ folder
```

### Backend (Heroku/Railway)
```bash
# Set environment variables
# Deploy code
```

## 📝 Environment Configuration

### PDF Reader Backend
```env
PORT=5001
AI_SERVICE_URL=http://localhost:5000
NODE_ENV=development
```

### Joke Generator Backend
```env
PORT=5002
JOKE_API_URL=https://v2.jokeapi.dev
NODE_ENV=development
```

### AI Service
```env
PORT=5000
MODEL_NAME=facebook/bart-large-cnn
FLASK_ENV=development
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - Open source and free for everyone!

## 🆘 Support

For issues or questions:
1. Check the README in each project folder
2. Review the setup guide
3. Check terminal output for error messages
4. Open a GitHub issue

## 🎉 You're All Set!

Both applications are ready to run! Choose one:

1. **PDF Reader with Voice AI** - Learn by listening to AI explanations
2. **Joke Generator** - Get daily laughs with categorized jokes

Happy coding! 🚀

---

**Created with ❤️ using modern web technologies**
