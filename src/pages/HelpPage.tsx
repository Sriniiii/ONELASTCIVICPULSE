import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { Input } from '@/components/ui/Input'
import { Search, LifeBuoy, BookOpen } from 'lucide-react'

const faqs = [
  {
    q: 'How do I report an issue?',
    a: 'Tap the large "+" button in the bottom navigation bar. Follow the on-screen steps to take a photo, confirm the location, add details, and submit your report.',
  },
  {
    q: 'How is my location used?',
    a: 'Your location is used only to accurately tag the issue for the local authorities. We respect your privacy and do not use this information for any other purpose.',
  },
  {
    q: 'What happens after I report an issue?',
    a: 'Your report is sent to the relevant municipal authority. You can track its status (Reported, In Progress, Resolved) in the app. You will receive notifications for any status updates.',
  },
  {
    q: 'Can I report issues offline?',
    a: 'Yes! If you lose internet connection while reporting, the app will save your report as a draft. It will be automatically submitted once you are back online.',
  },
]

const HelpPage: React.FC = () => {
  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-heading text-text-primary">Help & Support</h1>
        <p className="text-text-secondary">Find answers to your questions and get help.</p>
      </motion.div>

      <Input
        placeholder="Search for help topics..."
        icon={<Search size={18} />}
      />

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
        <Accordion>
          {faqs.map((faq, index) => (
            <AccordionItem key={index} title={faq.q}>
              {faq.a}
            </AccordionItem>
          ))}
        </Accordion>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card hoverable className="p-6 flex items-start space-x-4">
          <LifeBuoy size={24} className="text-primary-500 mt-1" />
          <div>
            <h3 className="font-bold text-lg">Contact Support</h3>
            <p className="text-text-secondary text-sm">Still have questions? Get in touch with our support team.</p>
          </div>
        </Card>
        <Card hoverable className="p-6 flex items-start space-x-4">
          <BookOpen size={24} className="text-secondary-500 mt-1" />
          <div>
            <h3 className="font-bold text-lg">User Guide</h3>
            <p className="text-text-secondary text-sm">Browse our comprehensive guide to using Civic Pulse.</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default HelpPage
