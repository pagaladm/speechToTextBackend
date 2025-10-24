# Speech-to-Text Application

A modern web application built with the MERN stack that allows users to record or upload audio files and convert them to text using Deepgram's advanced speech-to-text API.

## Features

- 🎤 **Audio Recording**: Record audio directly in the browser using the MediaRecorder API
- 📁 **File Upload**: Upload audio files (MP3, WAV, M4A, OGG) up to 10MB
- 🌍 **Multi-language Support**: Support for 13+ languages including English, Spanish, French, German, etc.
- 🤖 **AI-Powered Transcription**: Uses Deepgram Nova-2 model for highly accurate speech-to-text conversion
- 💾 **Persistent Storage**: Store transcriptions in MongoDB with full history
- 🎨 **Modern UI**: Beautiful, responsive interface built with Tailwind CSS
- ⚡ **Real-time Updates**: Live status updates during transcription processing
- 📝 **Smart Formatting**: Automatic punctuation, paragraphs, and smart formatting

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **Multer** - File upload handling
- **Deepgram SDK** - Speech-to-text conversion with Nova-2 model

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client

## Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Deepgram API key (optional, for real speech-to-text functionality)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd speech-to-text-app
```

### 2. Install Dependencies

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```bash
cp env.example .env
```

Edit the `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/speech-to-text

# Deepgram API Key
DEEPGRAM_API_KEY=your_deepgram_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 4. Database Setup

Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in your `.env` file.

## Running the Application

### Development Mode

Start both frontend and backend concurrently:
```bash
npm run dev
```

Or start them separately:

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

### Production Mode

Build the frontend:
```bash
npm run build
```

Start the backend:
```bash
npm start
```

## API Endpoints

### Speech-to-Text
- `POST /api/speech-to-text` - Upload audio file for transcription
- `GET /api/speech-to-text/status/:id` - Get transcription status

### Transcriptions
- `GET /api/transcriptions` - Get all transcriptions
- `GET /api/transcriptions/:id` - Get specific transcription
- `DELETE /api/transcriptions/:id` - Delete transcription

### Health
- `GET /api/health` - Health check endpoint

## Usage

1. **Upload Audio File**:
   - Click "Choose File" or drag and drop an audio file
   - Supported formats: MP3, WAV, M4A, OGG
   - Maximum file size: 10MB

2. **Record Audio**:
   - Click the record button to start recording
   - Click the stop button when finished
   - Click "Convert to Text" to process the recording

3. **View Transcriptions**:
   - All transcriptions appear in the right panel
   - Processing status is shown in real-time
   - Completed transcriptions display the converted text

4. **Language Selection**:
   - Use the language dropdown to select the audio language
   - This improves transcription accuracy

## Configuration

### Deepgram API Setup

1. Sign up for a free account at [Deepgram](https://deepgram.com/)
2. Get your API key from the [Deepgram Console](https://console.deepgram.com/)
3. Add it to your `.env` file as `DEEPGRAM_API_KEY`
4. Without an API key, the app will use mock transcriptions for demo purposes

**Deepgram Benefits:**
- Free tier with 45,000 minutes per month
- Highly accurate Nova-2 model
- Fast processing times
- Smart formatting and punctuation
- Multi-language support

### MongoDB Setup

**Local MongoDB:**
1. Install MongoDB locally
2. Start MongoDB service
3. Use `mongodb://localhost:27017/speech-to-text` as your URI

**MongoDB Atlas:**
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in your `.env` file

## File Structure

```
speech-to-text-app/
├── backend/
│   ├── models/
│   │   └── Transcription.js
│   ├── routes/
│   │   ├── transcriptions.js
│   │   └── speechToText.js
│   ├── services/
│   │   └── speechToTextService.js
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AudioRecorder.jsx
│   │   │   ├── FileUploader.jsx
│   │   │   ├── LanguageSelector.jsx
│   │   │   └── TranscriptionList.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── package.json
├── env.example
└── README.md
```

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running
   - Check your connection string in `.env`
   - Verify network connectivity for Atlas

2. **File Upload Fails**:
   - Check file size (must be < 10MB)
   - Verify file format is supported
   - Ensure backend is running

3. **Transcription Stuck on Processing**:
   - Check Deepgram API key is valid
   - Verify API quota and billing
   - Check server logs for errors

4. **Frontend Not Loading**:
   - Ensure frontend dependencies are installed
   - Check if port 3000 is available
   - Verify Vite configuration

### Logs

Check the console for detailed error messages:
- Backend logs: Terminal where you ran `npm run server`
- Frontend logs: Browser developer console
- Network logs: Browser Network tab

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.
