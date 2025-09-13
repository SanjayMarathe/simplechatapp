import { useState, useEffect } from 'react'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [ws, setWs] = useState(null)

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:3007')

    setWs(socket)

    socket.onmessage = async (event) => {
      let messageText = ''
      if (event.data instanceof Blob) {
        messageText = await event.data.text()
      } else {
        messageText = event.data
      }
      // Update messages array for better control
      setMessages((prevMessages) => [...prevMessages, messageText])
    }

    socket.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    socket.onclose = ( ) => {
      console.log('WebSocket connection closed')
      setWs(null)
    }   

    return () => {
      socket.close()
      setWs(null)
    }

  }, [])

  const handleSend = () => {
    if (ws && ws.readyState === WebSocket.OPEN && input.trim()) {
      ws.send(input)
      setMessages((prevMessages) => [...prevMessages, input]) // Immediately reflect sent message
      setInput('') // Clear input field after sending
    } else if (ws && ws.readyState !== WebSocket.OPEN) {
      console.warn('WebSocket is not open. ReadyState:', ws.readyState)
    }
  }

  return (
    <>
      <h1>Chat App</h1>
      <div style={{ border: '1px solid black', height: '300px', overflowY: 'auto', marginBottom: '10px' }}>
        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={handleSend}>
        Send
      </button>
    </>
  )
}

export default App