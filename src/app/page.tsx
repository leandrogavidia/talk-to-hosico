"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Check, Copy, Send, Star } from "lucide-react"
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function HosicoChatbot() {
  const { messages, input, handleInputChange, handleSubmit, status } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([])
  const [copied, setCopied] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const copyCA = async () => {
    const ca = "9wK8yN6iz1ie5kEJkvZCTxyN1x5sTdNfx8yeMY8Ebonk"
    try {
      await navigator.clipboard.writeText(ca)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const generateStars = () => {
      const newStars = []
      for (let i = 0; i < 50; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          delay: Math.random() * 3,
        })
      }
      setStars(newStars)
    }
    generateStars()
  }, [])

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (input.trim()) {
      handleSubmit(e)
    }
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 25%, #2563eb 50%, #1d4ed8 75%, #1e3a8a 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: "3s",
            }}
          >
            <Star size={star.size * 4} className="text-yellow-300 fill-yellow-300 opacity-70" />
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-4xl bg-white/10 backdrop-blur-md border-yellow-400/30 shadow-2xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-center space-x-2">
              <Star className="text-yellow-300 fill-yellow-300" size={20} />
              <span className="text-yellow-300 font-semibold">Talk to Hosico</span>
              <Star className="text-yellow-300 fill-yellow-300" size={20} />
            </div>
          </CardHeader>


          <div className="mb-6 flex gap-5 items-center justify-center">
            <Button
              onClick={copyCA}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 shadow-lg border-2 border-yellow-300"
            >
              <div className="flex items-center space-x-2">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? "Copied!" : "Copy CA"}</span>
              </div>
            </Button>
            <p className="text-blue-200 text-xs mt-2 text-center font-mono">9wK8...Ebonk</p>
          </div>

          <CardContent className="h-[60vh] overflow-y-auto space-y-4 px-6">
            {messages.length === 0 && (
              <div className="text-center text-blue-100 py-8">
                <div className="mb-4">
                  <img
                    src="/hosico-avatar.png"
                    alt="Hosico"
                    className="w-16 h-16 rounded-full mx-auto border-2 border-yellow-400"
                  />
                </div>
                <p className="text-lg mb-2">Meow! Welcome Star Shooter! 🌟</p>
                <p className="text-sm opacity-80">Ask me anything about Hosico community, Solana, or the cosmos!</p>
              </div>
            )}

            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-start space-x-3 max-w-[80%] ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  <div className={`flex-shrink-0 ${message.role === "user" ? "ml-3" : "mr-3"}`}>
                    {message.role === "assistant" ? (
                      <img
                        src="/hosico-avatar.png"
                        alt="Hosico"
                        className="w-8 h-8 rounded-full border-2 border-yellow-400"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">U</span>
                      </div>
                    )}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl ${message.role === "user"
                      ? "bg-orange-500 text-white"
                      : "bg-white/20 text-white border border-yellow-400/30"
                      }`}
                  >
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      <Markdown
                        remarkPlugins={[remarkGfm]}
                        components={
                          {
                            a(props) {
                              const { ...rest } = props
                              return <a target="_blank" rel="noopener noreferrer" className="font-semibold cursor-pointer text-yellow-400 underline" {...rest}></a>
                            },
                          }
                        }
                      >
                        {message.content}

                      </Markdown>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {status === 'submitted' && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3 max-w-[80%]">
                  <img
                    src="/hosico-avatar.png"
                    alt="Hosico"
                    className="w-8 h-8 rounded-full border-2 border-yellow-400"
                  />
                  <div className="bg-white/20 text-white border border-yellow-400/30 px-4 py-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-yellow-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-yellow-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>

          <CardFooter className="p-6 pt-4">
            <form onSubmit={onSubmit} className="flex w-full space-x-3">
              <Input
                value={input}
                onChange={handleInputChange}
                placeholder="Ask Hosico anything about Hosico community, Solana, or the cosmos..."
                className="flex-grow bg-white/10 border-yellow-400/30 text-white placeholder:text-white focus:border-yellow-400 focus:ring-yellow-400"
                disabled={status === 'streaming' || status === 'submitted'}
              />
              <Button
                type="submit"
                disabled={status === 'streaming' || status === 'submitted' || !input.trim()}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 transition-all duration-200 hover:scale-105"
              >
                <Send size={18} />
              </Button>
            </form>
          </CardFooter>
        </Card>

        <div className="mt-6 text-center text-blue-200 text-sm">
          <p>Powered by Hosico • Built on Solana • Shoot for the stars! ⭐</p>
        </div>
      </div>
    </div>
  )
}
