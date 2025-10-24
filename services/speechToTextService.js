const { createClient } = require('@deepgram/sdk');
const fs = require('fs');

class SpeechToTextService {
  constructor() {
    this.deepgramApiKey = process.env.DEEPGRAM_API_KEY;
    this.deepgram = this.deepgramApiKey ? createClient(this.deepgramApiKey) : null;
  }

  async convertSpeechToText(filePath, language = 'en-US') {
    try {
      if (this.deepgram) {
        return await this.convertWithDeepgram(filePath, language);
      }

      // Fallback if API key not set
      return await this.convertWithMockService(filePath, language);
    } catch (error) {
      console.error('Speech-to-text conversion error:', error);
      throw new Error(`Speech-to-text conversion failed: ${error.message}`);
    }
  }

  async convertWithDeepgram(filePath, language) {
    try {
      // Map of supported languages
      const languageMap = {
        'en-US': 'en-US',
        'en-GB': 'en-GB',
        'es-ES': 'es',
        'fr-FR': 'fr',
        'de-DE': 'de',
        'it-IT': 'it',
        'pt-BR': 'pt',
        'ru-RU': 'ru',
        'ja-JP': 'ja',
        'ko-KR': 'ko',
        'zh-CN': 'zh',
        'hi-IN': 'hi',
        'ar-SA': 'ar',
      };

      const deepgramLanguage = languageMap[language] || 'en-US';

      console.log(`Processing audio with Deepgram (language: ${deepgramLanguage})`);

      const audioBuffer = fs.readFileSync(filePath);

      const options = {
        model: 'nova-2',
        language: deepgramLanguage,
        smart_format: true,
        punctuate: true,
        paragraphs: true,
        utterances: true,
        numerals: true,
      };

      // Transcribe the audio
      const response = await this.deepgram.listen.prerecorded.transcribeFile(audioBuffer, options);

      const result = response.result;

      if (!result || !result.results || !result.results.channels || result.results.channels.length === 0) {
        throw new Error('No transcription results received from Deepgram');
      }

      const channel = result.results.channels[0];
      const alternative = channel.alternatives[0];

      const transcript = alternative.transcript;
      const confidence = alternative.confidence || null;
      const duration = result.metadata?.duration || 0;

      console.log(`✅ Deepgram transcription completed. Confidence: ${confidence}`);

      return {
        text: transcript,
        confidence,
        duration,
        words: alternative.words || [],
        paragraphs: result.results.paragraphs?.paragraphs || [],
      };
    } catch (error) {
      console.error('Deepgram conversion error:', error);
      throw new Error(`Deepgram conversion failed: ${error.message}`);
    }
  }

  // Mock fallback if no API key
  async convertWithMockService() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockTranscriptions = [
          'This is a mock transcription. Please configure your Deepgram API key for real transcription.',
          'Hello, this is a simulated Deepgram response.',
          'Audio processed successfully — this is a placeholder result.',
          'Speech-to-text completed (mock mode).'
        ];

        const randomText = mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];

        resolve({
          text: randomText,
          confidence: 0.85,
          duration: 5.2,
          words: [],
          paragraphs: [],
        });
      }, 2000);
    });
  }

  // Supported languages
  getSupportedLanguages() {
    return [
      { code: 'en-US', name: 'English (US)' },
      { code: 'en-GB', name: 'English (UK)' },
      { code: 'es-ES', name: 'Spanish' },
      { code: 'fr-FR', name: 'French' },
      { code: 'de-DE', name: 'German' },
      { code: 'it-IT', name: 'Italian' },
      { code: 'pt-BR', name: 'Portuguese (Brazil)' },
      { code: 'ru-RU', name: 'Russian' },
      { code: 'ja-JP', name: 'Japanese' },
      { code: 'ko-KR', name: 'Korean' },
      { code: 'zh-CN', name: 'Chinese (Simplified)' },
      { code: 'hi-IN', name: 'Hindi' },
      { code: 'ar-SA', name: 'Arabic' },
    ];
  }

  // Model details
  getModelInfo() {
    return {
      name: 'Nova-2',
      description: "Deepgram's latest general-purpose model with high accuracy.",
      features: [
        'Smart formatting',
        'Punctuation',
        'Paragraphs',
        'Utterances',
        'Numerals',
        'Multi-language support',
      ],
    };
  }
}

module.exports = new SpeechToTextService();
