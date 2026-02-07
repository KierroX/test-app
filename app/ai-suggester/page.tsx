'use client';

import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AISuggesterPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm your AI fabric advisor. Tell me about what you're looking for - occasion, style preferences, who it's for (woman or child), and I'll suggest the perfect textiles for you!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<typeof products>([]);

  const quickPrompts = [
    "Comfortable summer dress for a 5-year-old girl",
    "Elegant evening wear for a wedding",
    "Soft fabrics for home decoration",
    "Playful kids' clothing for outdoor activities",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);

    // Add user message
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

    // Simulate AI response (in production, this would call Vercel AI SDK)
    setTimeout(() => {
      const response = generateResponse(userMessage);
      setMessages((prev) => [...prev, { role: 'assistant', content: response.message }]);
      setSuggestions(response.products);
      setIsLoading(false);
    }, 1500);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  const resetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: "Hi! I'm your AI fabric advisor. Tell me about what you're looking for!",
      },
    ]);
    setSuggestions([]);
    setInput('');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full mb-6">
          <Sparkles className="w-6 h-6 text-primary-500 animate-pulse-soft" />
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            AI-Powered Recommendations
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
          Fabric <span className="text-gradient">Suggester</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Let our AI help you find the perfect textiles based on your needs
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fabric-card flex flex-col h-[600px]"
        >
          {/* Chat Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">AI Assistant</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Always here to help
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={resetChat}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              aria-label="Reset chat"
            >
              <RefreshCw className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                      : 'glass'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="glass p-4 rounded-2xl">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Quick Prompts */}
          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                Try these:
              </p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickPrompt(prompt)}
                    className="px-3 py-1.5 glass rounded-full text-xs hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe what you're looking for..."
                className="flex-1 px-4 py-3 glass rounded-full focus:outline-none focus:ring-4 focus:ring-primary-400/50"
                disabled={isLoading}
                aria-label="Message input"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Suggestions Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="fabric-card p-6">
            <h3 className="text-2xl font-display font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary-500" />
              Recommendations
            </h3>
            {suggestions.length === 0 ? (
              <div className="text-center py-12">
                <Bot className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4 animate-pulse-soft" />
                <p className="text-gray-600 dark:text-gray-400">
                  Tell me what you're looking for and I'll suggest the perfect products!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {suggestions.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard product={product} index={index} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Mock AI response generator (replace with actual Vercel AI SDK in production)
function generateResponse(userInput: string): { message: string; products: typeof products } {
  const lowerInput = userInput.toLowerCase();
  
  let selectedProducts: typeof products = [];
  let message = '';

  if (lowerInput.includes('kid') || lowerInput.includes('child') || lowerInput.includes('girl') || lowerInput.includes('boy')) {
    selectedProducts = products.filter(p => p.category === 'kids-clothing').slice(0, 3);
    message = "Great! I've found some wonderful kids' textiles that are soft, playful, and perfect for little ones. These fabrics are comfortable and designed for active children.";
  } else if (lowerInput.includes('dress') || lowerInput.includes('evening') || lowerInput.includes('wedding')) {
    selectedProducts = products.filter(p => p.category === 'women-clothing').slice(0, 3);
    message = "Perfect! Here are some elegant pieces that would be ideal for special occasions. These textiles combine style with comfort for a stunning look.";
  } else if (lowerInput.includes('home') || lowerInput.includes('decoration') || lowerInput.includes('cushion')) {
    selectedProducts = products.filter(p => p.category === 'home-textiles').slice(0, 3);
    message = "Excellent choice! These home textiles will add warmth and style to your living space. Perfect for creating a cozy atmosphere.";
  } else if (lowerInput.includes('summer') || lowerInput.includes('light') || lowerInput.includes('comfortable')) {
    selectedProducts = products.filter(p => p.description.toLowerCase().includes('cotton') || p.description.toLowerCase().includes('light')).slice(0, 3);
    message = "I've selected some breathable, comfortable fabrics perfect for warm weather. These pieces are lightweight and ideal for summer!";
  } else {
    selectedProducts = products.slice(0, 3);
    message = "Based on your preferences, here are some of our best-selling items. Each piece is carefully crafted with quality materials!";
  }

  return { message, products: selectedProducts };
}
