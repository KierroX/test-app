'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
          Get in <span className="text-gradient">Touch</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Have questions about our products? Want to place an order? We're here to help!
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fabric-card p-8"
        >
          <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">
            Send us a Message
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-400/50"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-400/50"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-400/50"
                placeholder="+91 98765 43210"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 glass rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-400/50 resize-none"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary flex items-center justify-center gap-2 text-lg py-4"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          {/* Info Cards */}
          <div className="fabric-card p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Visit Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          <div className="fabric-card p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-accent-500 to-nature-500 rounded-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Call Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  +91 98765 43210
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  Mon-Sat: 10 AM - 7 PM
                </p>
              </div>
            </div>
          </div>

          <div className="fabric-card p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Email Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  hello@kierrox.com
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  We reply within 24 hours
                </p>
              </div>
            </div>
          </div>

          <div className="fabric-card p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-nature-500 to-accent-500 rounded-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  WhatsApp
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  +91 98765 43210
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  Quick responses via WhatsApp
                </p>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="fabric-card p-6">
            <h3 className="font-display font-bold text-xl mb-4 text-gray-900 dark:text-white">
              Business Hours
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Monday - Friday</span>
                <span className="font-semibold text-gray-900 dark:text-white">10:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Saturday</span>
                <span className="font-semibold text-gray-900 dark:text-white">10:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Sunday</span>
                <span className="font-semibold text-gray-900 dark:text-white">Closed</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
