import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa'
import { generateChatbotReply } from '../services/chatbotService'

const DEFAULT_WELCOME_MESSAGE =
  "Hello! I'm Mohd Faizan's AI Portfolio Assistant. Ask me anything about his projects, technical skills, education, experience, certifications, or how to contact him."

const QUICK_PROMPTS = [
  'Tell me about Mohd Faizan',
  'What are his top projects?',
  'What skills does he have?',
  'How can I contact him?',
]

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: DEFAULT_WELCOME_MESSAGE, isBot: true },
  ])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const messagesEndRef = useRef(null)
  const abortControllerRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isStreaming])

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  const sendMessage = async (rawText) => {
    const userQuery = rawText.trim()
    if (!userQuery || isStreaming) return

    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    const historySnapshot = messages
    setMessages(prev => [
      ...prev,
      { text: userQuery, isBot: false },
      { text: '', isBot: true },
    ])
    setInput('')
    setIsStreaming(true)

    try {
      await generateChatbotReply({
        query: userQuery,
        history: historySnapshot,
        signal: controller.signal,
        onChunk: (partialText) => {
          setMessages(prev => {
            const updated = [...prev]
            const lastIndex = updated.length - 1
            if (lastIndex >= 0 && updated[lastIndex].isBot) {
              updated[lastIndex] = { ...updated[lastIndex], text: partialText }
            }
            return updated
          })
        },
      })
    } finally {
      if (!controller.signal.aborted) {
        setIsStreaming(false)
      }
    }
  }

  const handleSend = () => {
    sendMessage(input)
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        type="button"
        aria-label="Open AI Assistant chat"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 w-13 h-13 rounded-full bg-gradient-to-tr from-brand-primary to-brand-accent text-dark-bg shadow-[0_0_25px_rgba(0,245,255,0.45)] items-center justify-center cursor-pointer ${isOpen ? 'hidden' : 'flex'}`}
      >
        <FaRobot size={22} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[min(520px,78dvh)] rounded-3xl bg-surface/95 backdrop-blur-2xl flex flex-col overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.78)]"
          >
            {/* Header */}
            <div className="p-4 bg-white/[0.06] border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-brand-primary/15 border border-brand-primary/30 flex items-center justify-center text-brand-primary">
                  <FaRobot size={15} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm leading-tight">AI Assistant</h3>
                  <span className="flex items-center gap-1.5 text-[11px] text-brand-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                    {isStreaming ? 'Generating...' : 'Online'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close AI Assistant chat"
                onClick={() => setIsOpen(false)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full text-text-muted hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Messages */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.isBot
                        ? 'bg-white/10 text-white rounded-tl-sm border border-white/5 text-justify'
                        : 'bg-gradient-to-r from-brand-primary to-brand-accent text-dark-bg font-medium rounded-tr-sm'
                    }`}
                  >
                    {msg.text || (
                      <span className="inline-flex gap-1.5 items-center py-1">
                        <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Quick Suggestions on initial state */}
              {messages.length === 1 && !isStreaming && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-brand-primary/15 border border-white/10 hover:border-brand-primary/40 text-text-muted hover:text-white transition-all cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3.5 border-t border-white/10 bg-dark-bg/85 backdrop-blur-md flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about Faizan's work..."
                disabled={isStreaming}
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-text-muted/60 focus:border-brand-primary transition-colors disabled:opacity-60"
              />
              <button
                type="button"
                aria-label="Send message"
                onClick={handleSend}
                disabled={!input.trim() || isStreaming}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-brand-primary text-dark-bg disabled:opacity-40 hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Chatbot
