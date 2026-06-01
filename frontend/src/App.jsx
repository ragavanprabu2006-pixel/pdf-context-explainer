import { useState } from 'react'
import axios from 'axios'

function App() {
  const [pdfFile, setPdfFile] = useState(null)
  const [extractedText, setExtractedText] = useState('')
  const [explanation, setExplanation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePDFUpload = async (file) => {
    setLoading(true)
    setError('')
    
    try {
      const formData = new FormData()
      formData.append('file', file)

      const uploadResponse = await axios.post('/api/pdf/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setPdfFile(file)
      setExtractedText(uploadResponse.data.text)
      
      const explainResponse = await axios.post('/api/explain', {
        text: uploadResponse.data.text
      })

      setExplanation(explainResponse.data.explanation)

    } catch (err) {
      setError(err.response?.data?.message || 'Error processing PDF')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.currentTarget.classList.add('border-blue-500', 'bg-blue-50')
  }

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50')
    const file = e.dataTransfer.files?.[0]
    if (file && file.type === 'application/pdf') {
      handlePDFUpload(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 p-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">📄 PDF Reader</h1>
          <p className="text-xl text-purple-100">with Voice AI Explanation</p>
        </div>

        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg mb-6">
            ⚠️ {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Upload PDF</h2>
              
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="border-3 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition"
                onClick={() => document.getElementById('fileInput')?.click()}
              >
                <div className="text-5xl mb-3">📄</div>
                <p className="text-gray-600 font-semibold mb-2">Drag and drop your PDF here</p>
                <p className="text-gray-500 text-sm">or click to select a file</p>
                <input
                  id="fileInput"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file && file.type === 'application/pdf') {
                      handlePDFUpload(file)
                    }
                  }}
                  className="hidden"
                  disabled={loading}
                />
              </div>
            </div>

            {pdfFile && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📖 PDF File</h2>
                <p className="font-semibold mb-2">File Name:</p>
                <p className="break-words text-gray-700">{pdfFile.name}</p>
                <p className="font-semibold mt-4 mb-2">File Size:</p>
                <p className="text-gray-700">{(pdfFile.size / 1024).toFixed(2)} KB</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {extractedText && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 Extracted Text</h2>
                <div className="bg-gray-50 p-4 rounded h-48 overflow-y-auto text-gray-700 text-sm leading-relaxed border border-gray-200">
                  {extractedText}
                </div>
              </div>
            )}

            {explanation && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🤖 AI Explanation</h2>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200 text-gray-800 leading-relaxed">
                  {explanation}
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <div className="animate-spin text-4xl mb-4">⚙️</div>
                <p className="text-lg text-gray-600 font-semibold">Processing your PDF...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App