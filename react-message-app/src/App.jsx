import { useState } from 'react'
import './App.css'

function App() {
  const [messageInput, setMessageInput] = useState('')
  const [displayedMessage, setDisplayedMessage] = useState('Hello World')

  const handleDisplayMessage = () => {
    setDisplayedMessage(messageInput)
  }

  return (
    <main className="message-container">
      <label htmlFor="messageInput">Message to Display</label>
      <input
        id="messageInput"
        type="text"
        value={messageInput}
        onChange={(event) => setMessageInput(event.target.value)}
        placeholder="Enter a message"
      />

      <button type="button" onClick={handleDisplayMessage}>
        Display Message
      </button>

      <p>{displayedMessage}</p>
    </main>
  )
}

export default App
