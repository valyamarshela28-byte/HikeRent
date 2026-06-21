'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, ChevronDown } from 'lucide-react'
import { knowledgeBase, quickReplies, findResponse } from '@/store/knowledge-base'

interface Message {
  id: string
  sender: 'bot' | 'user'
  text: string
  typing?: boolean
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Halo! 👋 Saya HikeBot, asisten virtual HikeRent.\n\nAda yang bisa saya bantu? Kamu bisa tanya soal harga, booking, produk, lokasi, atau tips pendakian!',
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || isTyping) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText,
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    const delay = 600 + Math.random() * 800
    setTimeout(() => {
      const response = findResponse(messageText)
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response,
      }
      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, delay)
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-forest hover:bg-forest-light text-white rounded-full shadow-lg shadow-forest/30 transition-all duration-300 flex items-center justify-center pulse-ring"
        aria-label="Buka chat HikeBot"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] max-h-[520px] bg-white rounded-2xl shadow-2xl shadow-forest/10 overflow-hidden flex flex-col border border-forest-50"
          >
            {/* Header */}
            <div className="bg-forest p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white text-sm">HikeBot</h3>
                <p className="text-forest-200 text-xs flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${isTyping ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`} />
                  {isTyping ? 'Sedang mengetik...' : 'Online'}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[300px] custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.sender === 'bot' ? 'bg-forest-50' : 'bg-earth/10'
                  }`}>
                    {msg.sender === 'bot' ? (
                      <Bot className="h-4 w-4 text-forest" />
                    ) : (
                      <User className="h-4 w-4 text-earth-dark" />
                    )}
                  </div>
                  <div className={`max-w-[80%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.sender === 'bot'
                      ? 'bg-forest-50 text-forest rounded-tl-md'
                      : 'bg-forest text-white rounded-tr-md'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-forest-50 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-forest" />
                  </div>
                  <div className="bg-forest-50 rounded-2xl rounded-tl-md px-4 py-3 flex gap-1">
                    <span className="w-2 h-2 bg-forest/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-forest/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-forest/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 py-2 border-t border-forest-50">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => handleSend(qr)}
                    className="px-3 py-1.5 bg-forest-50 text-forest rounded-full text-xs font-medium whitespace-nowrap hover:bg-forest-100 transition-colors"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-forest-50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ketik pesan..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-tan-light/50 border-0 text-sm text-forest placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-forest-100"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isTyping}
                  className="w-9 h-9 bg-forest hover:bg-forest-light rounded-full flex items-center justify-center text-white transition-colors disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
