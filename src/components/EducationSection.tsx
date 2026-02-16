import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
export function EducationSection() {
  const education = [
  {
    school: 'PSE Institute - School of Business',
    degree: 'Web & App Development',
    period: '2024 - 2026',
    details: [
    'Install and configure work environment',
    'Create user interface mockups & static UIs',
    'Develop dynamic components & server side logic',
    'Database management (SQL & NoSQL)',
    'Deployment documentation']

  },
  {
    school: 'PSE-Institute',
    degree: 'Foundation Studies Division',
    period: '2024',
    details: ["Pour un Sourire d'Enfant foundation program"]
  },
  {
    school: 'Hun Sen Damber High School',
    degree: 'Grade 12',
    period: '2023',
    details: ['High School Diploma']
  }];

  return (
    <section
      id="education"
      className="py-20 bg-pink-50/30 dark:bg-slate-800/30 transition-colors duration-300">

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
            Academic Background
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mt-2 transition-colors">
            Education
          </h2>
          <div className="w-20 h-1.5 bg-pink-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {education.map((edu, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border-t-4 border-pink-400 flex flex-col h-full">

              <div className="bg-pink-50 dark:bg-slate-700 w-12 h-12 rounded-full flex items-center justify-center text-pink-500 dark:text-pink-400 mb-6 transition-colors">
                <GraduationCap size={24} />
              </div>

              <span className="text-sm font-semibold text-pink-500 dark:text-pink-400 mb-2 block transition-colors">
                {edu.period}
              </span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2 transition-colors">
                {edu.degree}
              </h3>
              <p className="text-gray-600 dark:text-slate-300 font-medium mb-4 transition-colors">
                {edu.school}
              </p>

              <div className="border-t border-gray-100 dark:border-slate-700 pt-4 mt-auto transition-colors">
                <ul className="space-y-2">
                  {edu.details.map((detail, i) =>
                <li
                  key={i}
                  className="flex items-start text-sm text-gray-500 dark:text-slate-400 transition-colors">

                      <Award
                    size={14}
                    className="mr-2 mt-0.5 text-pink-300 dark:text-pink-500 flex-shrink-0" />

                      {detail}
                    </li>
                )}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}