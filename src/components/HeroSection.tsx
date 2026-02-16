import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 pb-10 bg-gradient-to-b from-pink-50 to-white dark:from-slate-900 dark:to-slate-900 overflow-hidden relative transition-colors duration-300">

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 -mr-20 w-96 h-96 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 animate-blob"></div>
      <div className="absolute top-40 left-0 -ml-20 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}
            className="flex-1 text-center lg:text-left">

            <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300 font-semibold text-sm mb-6 tracking-wide uppercase transition-colors">
              Available for Internship
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-slate-100 mb-6 leading-tight transition-colors">
              Hello, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 dark:from-pink-400 dark:to-purple-500">
                BIN Lyka
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 dark:text-slate-300 mb-6 font-medium transition-colors">
              Full Stack Developer Intern
            </h2>
            <p className="text-gray-500 dark:text-slate-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed transition-colors">
              A passionate Web & Mobile App Development student crafting
              beautiful, functional digital experiences. Specializing in React,
              Next.js, and modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="px-8 py-3.5 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-all shadow-lg hover:shadow-pink-500/30 flex items-center gap-2 w-full sm:w-auto justify-center">

                Contact Me <ArrowRight size={18} />
              </a>
              <a
                href="/pasted-image.png"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border border-gray-200 dark:border-slate-700 rounded-full font-semibold hover:border-pink-300 dark:hover:border-pink-500 hover:text-pink-500 dark:hover:text-pink-400 transition-all shadow-sm hover:shadow-md flex items-center gap-2 w-full sm:w-auto justify-center">

                View CV <Download size={18} />
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-gray-400 dark:text-slate-500">
              <a
                href="#"
                className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors transform hover:scale-110">

                <Github size={24} />
              </a>
              <a
                href="#"
                className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors transform hover:scale-110">

                <Linkedin size={24} />
              </a>
              <a
                href="mailto:binlyka83@gmail.com"
                className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors transform hover:scale-110">

                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="flex-1 relative">

            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-pink-300 dark:border-pink-800 animate-spin-slow transition-colors"></div>
              <div className="absolute -inset-4 rounded-full border border-pink-100 dark:border-slate-800 transition-colors"></div>

              {/* Main Image */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl transition-colors">
                <img
                  src="/pasted-image-1.png"
                  alt="BIN Lyka"
                  className="w-full h-full object-cover" />

              </div>

              {/* Floating badges */}
              <motion.div
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 1
                }}
                className="absolute -bottom-6 -left-12 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl flex items-center gap-3 transition-colors border border-gray-100 dark:border-slate-700">

                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full">
                  <span className="text-xl">💻</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Focus
                  </p>
                  <p className="text-sm font-bold text-gray-800 dark:text-slate-200">
                    Web Dev
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{
                  y: -20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 1.2
                }}
                className="absolute -top-6 -right-12 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl flex items-center gap-3 transition-colors border border-gray-100 dark:border-slate-700">

                <div className="bg-pink-100 dark:bg-pink-900/30 p-2 rounded-full">
                  <span className="text-xl">✨</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Experience
                  </p>
                  <p className="text-sm font-bold text-gray-800 dark:text-slate-200">
                    Intern
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}