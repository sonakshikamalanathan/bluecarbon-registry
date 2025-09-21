import './styles.css';
import './index.css';
import React from 'react'
import { createRoot } from 'react-dom/client'
import UploadForm from './components/UploadForm'

function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>BlueCarbon — Upload Demo</h2>
      <UploadForm />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
