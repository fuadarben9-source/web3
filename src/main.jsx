import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { MouseModeProvider } from './mouse/MouseModeContext.jsx'
import { SpeechProvider } from './speech/SpeechContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <MouseModeProvider>
        <SpeechProvider>
          <App />
        </SpeechProvider>
      </MouseModeProvider>
    </LanguageProvider>
  </React.StrictMode>,
)
