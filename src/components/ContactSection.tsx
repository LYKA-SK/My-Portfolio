import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 bg-gray-900 dark:bg-slate-950 text-white relative overflow-hidden transition-colors duration-300">

      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 max-w-2xl mx-auto">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>

            <span className="text-pink-400 font-semibold tracking-wider uppercase text-sm">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Let's Work Together
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              I'm a Full-Stack Developer open to new opportunities. Feel free to reach out if you'd like to collaborate or just want to say hi!
            </p>

            <div className="space-y-6">
              <a
                href="mailto:binlyka83@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800 dark:bg-slate-900 hover:bg-gray-700 dark:hover:bg-slate-800 transition-colors group">
                <div className="bg-gray-700 dark:bg-slate-800 p-3 rounded-full text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email Me</p>
                  <p className="text-lg font-medium text-white">binlyka83@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+85587972624"
                className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800 dark:bg-slate-900 hover:bg-gray-700 dark:hover:bg-slate-800 transition-colors group">
                <div className="bg-gray-700 dark:bg-slate-800 p-3 rounded-full text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call Me</p>
                  <p className="text-lg font-medium text-white">+855 87972624</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800 dark:bg-slate-900 transition-colors">
                <div className="bg-gray-700 dark:bg-slate-800 p-3 rounded-full text-pink-400 transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-lg font-medium text-white">Phnom Penh, Cambodia</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}