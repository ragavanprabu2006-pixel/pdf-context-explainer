from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

PORT = int(os.getenv('PORT', 5000))

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'AI Service running'})

@app.route('/extract-pdf', methods=['POST'])
def extract_pdf():
    try:
        data = request.json
        file_path = data.get('filePath')
        
        if not file_path or not os.path.exists(file_path):
            return jsonify({'error': 'File not found'}), 400
        
        # Simple placeholder - in production use pdfplumber
        text = "PDF content extracted successfully. This is a placeholder. Install pdfplumber for real PDF extraction."
        
        return jsonify({
            'success': True,
            'text': text,
            'pages': 1
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/explain', methods=['POST'])
def explain():
    try:
        data = request.json
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Simple explanation - in production use Hugging Face transformers
        explanation = f"Summary: {text[:300]}...\n\nThis is a placeholder explanation. Install transformers and torch for AI-powered explanations."
        
        return jsonify({
            'success': True,
            'explanation': explanation
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/tts', methods=['POST'])
def text_to_speech():
    try:
        data = request.json
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Return a simple audio file placeholder
        # In production, use Google Text-to-Speech or pyttsx3
        return jsonify({'message': 'TTS placeholder. Install pyttsx3 or use Google Cloud TTS.'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

if __name__ == '__main__':
    print(f"🚀 AI Service on port {PORT}...")
    app.run(host='0.0.0.0', port=PORT, debug=True)