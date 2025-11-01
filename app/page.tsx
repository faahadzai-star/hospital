'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Heart, MapPin, Calendar, Shield, Sparkles, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Smart <span className="text-[#2962FF]">Medical Assistant</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Find nearby hospitals, connect with the right doctors, and book appointments 
              with AI-powered recommendations tailored to your symptoms.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/hospitals">
                <Button size="lg" className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Find Hospitals
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" size="lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 w-full max-w-4xl"
          >
            <div className="bg-gradient-to-br from-[#2962FF] to-[#0047AB] rounded-2xl p-12 shadow-2xl">
              <Heart className="w-20 h-20 text-white mx-auto mb-6" fill="white" />
              <h2 className="text-3xl font-bold text-white mb-4">
                Healthcare Made Simple
              </h2>
              <p className="text-blue-100 text-lg">
                Powered by AI to help you make informed healthcare decisions
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose MediAssist?
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for better healthcare access
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: 'Find Nearby Hospitals',
                description: 'Locate hospitals within 10km using GPS and see them on an interactive map',
                color: '#2962FF',
              },
              {
                icon: Sparkles,
                title: 'AI-Powered Recommendations',
                description: 'Get personalized doctor suggestions based on your symptoms using advanced AI',
                color: '#00C49A',
              },
              {
                icon: Calendar,
                title: 'Easy Appointment Booking',
                description: 'Book appointments with doctors and track their status in real-time',
                color: '#0047AB',
              },
              {
                icon: Users,
                title: 'Expert Doctors',
                description: 'Access a network of qualified specialists with ratings and availability',
                color: '#2962FF',
              },
              {
                icon: Shield,
                title: 'Secure & Private',
                description: 'Your medical data is protected with enterprise-grade security',
                color: '#00C49A',
              },
              {
                icon: Heart,
                title: 'Medical History',
                description: 'Store and manage your medical records in one secure place',
                color: '#0047AB',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-50 rounded-xl p-8 shadow-md hover:shadow-xl transition-all"
              >
                <feature.icon
                  className="w-12 h-12 mb-4"
                  style={{ color: feature.color }}
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#2962FF] to-[#00C49A] rounded-2xl p-12 text-center shadow-2xl"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who trust MediAssist for their healthcare needs
          </p>
          <Link href="/signup">
            <Button variant="outline" size="lg" className="bg-white text-[#2962FF] hover:bg-gray-100">
              Create Free Account
            </Button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
