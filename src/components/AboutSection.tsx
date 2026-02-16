import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Calendar, Globe } from 'lucide-react';
export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="text-center mb-16">

          <span className="text-pink-500 dark:text-pink-400 font-semibold tracking-wider uppercase text-sm">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mt-2 transition-colors">
            Personal Information
          </h2>
          <div className="w-20 h-1.5 bg-pink-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}
            className="space-y-6">

            <h3 className="text-2xl font-bold text-gray-800 dark:text-slate-100 transition-colors">
              A dedicated{' '}
              <span className="text-pink-500 dark:text-pink-400">
                Full Stack Developer
              </span>{' '}
              based in Phnom Penh
            </h3>
            <p className="text-gray-600 dark:text-slate-300 leading-relaxed transition-colors">
              I am a student of Web Mobile App Development, with strong skills
              in technical implementation, teamwork, and communication. Through
              my education, I have gained extensive experience in studying and
              practicing digital skills such as project websites, portfolio
              sites, coding, Figma design, and E-commerce websites.
            </p>
            <p className="text-gray-600 dark:text-slate-300 leading-relaxed transition-colors">
              I have practical experience including a 1-month volunteer position
              at Shack Collective Company, where I honed my skills in a
              real-world environment. I am passionate about learning new
              technologies and languages, always striving to improve my craft.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-slate-800 rounded-xl border border-pink-100 dark:border-slate-700 transition-colors">
                <div className="bg-white dark:bg-slate-700 p-2 rounded-full shadow-sm text-pink-500 dark:text-pink-400 transition-colors">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Age
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-slate-200">
                    21 Years Old
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-slate-800 rounded-xl border border-pink-100 dark:border-slate-700 transition-colors">
                <div className="bg-white dark:bg-slate-700 p-2 rounded-full shadow-sm text-pink-500 dark:text-pink-400 transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-slate-200">
                    Phnom Penh
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-slate-800 rounded-xl border border-pink-100 dark:border-slate-700 transition-colors">
                <div className="bg-white dark:bg-slate-700 p-2 rounded-full shadow-sm text-pink-500 dark:text-pink-400 transition-colors">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Experience
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-slate-200">
                    Intern Level
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-slate-800 rounded-xl border border-pink-100 dark:border-slate-700 transition-colors">
                <div className="bg-white dark:bg-slate-700 p-2 rounded-full shadow-sm text-pink-500 dark:text-pink-400 transition-colors">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Languages
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-slate-200">
                    Khmer, English
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}
            className="relative">

            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 relative z-10 transition-colors">
              <h4 className="text-xl font-bold text-gray-800 dark:text-slate-100 mb-6 transition-colors">
                Soft Skills
              </h4>
              <div className="space-y-4">
                {[
                {
                  name: 'Communication',
                  level: 90
                },
                {
                  name: 'Teamwork',
                  level: 95
                },
                {
                  name: 'Problem Solving',
                  level: 85
                },
                {
                  name: 'Flexibility',
                  level: 90
                },
                {
                  name: 'Fast Learner',
                  level: 95
                }].
                map((skill, index) =>
                <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-pink-500 dark:text-pink-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2.5 transition-colors">
                      <motion.div
                      initial={{
                        width: 0
                      }}
                      whileInView={{
                        width: `${skill.level}%`
                      }}
                      viewport={{
                        once: true
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + index * 0.1
                      }}
                      className="bg-pink-500 h-2.5 rounded-full">
                    </motion.div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-10 -right-10 w-full h-full bg-pink-100 dark:bg-slate-800/50 rounded-3xl -z-0 transform rotate-3 transition-colors"></div>
          </motion.div>
        </div>
      </div>
    </section>);

}