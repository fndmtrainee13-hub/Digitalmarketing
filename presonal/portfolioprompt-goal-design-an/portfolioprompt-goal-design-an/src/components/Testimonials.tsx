import React from 'react'
import { Card } from './ui/Card'
import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'Kumar delivered our analytics dashboard ahead of schedule and exceeded expectations!',
    name: 'Jane Doe',
    title: 'Marketing Lead, Acme Corp',
    image: '/testimonials/jane.jpg',
  },
  {
    quote: 'The GenAI prototype was creative, fast, and reliable. Highly recommend!',
    name: 'John Smith',
    title: 'CTO, InnovateX',
    image: '/testimonials/john.jpg',
  },
  // ...add more testimonials
]

export const Testimonials: React.FC = () => (
  <section className="py-16 px-4 bg-gray-50">
    <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {testimonials.map((t, idx) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
        >
          <Card className="flex flex-col md:flex-row items-center gap-4 p-6">
            <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover mb-2 md:mb-0" />
            <div>
              <p className="italic text-lg mb-2">“{t.quote}”</p>
              <span className="block font-bold">{t.name}</span>
              <span className="block text-sm text-gray-500">{t.title}</span>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </section>
)
