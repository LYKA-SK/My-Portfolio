import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
export function ExperienceSection() {
  const experiences = [
  {
    id: 1,
    role: 'Intern as Front-end Developer',
    company: 'Shack Collective Company',
    location: 'Phnom Penh',
    period: '2025',
    description: [
    'UI design with Figma',
    'Build static Website with Next.js',
    'Build Product CRUD APIs-Endpoint'],

    current: true
  },
  {
    id: 2,
    role: 'Part time work as Seller',
    company: 'Family Business',
    location: 'Tboung Khmum',
    period: '2023',
    description: [
    'Selling vegetables to customers',
    'Wait for the place',
    'Sell food',
    'Prepare the luggage space'],

    current: false
  },
  {
    id: 3,
    role: 'Part time work as Online Seller',
    company: 'Self-employed',
    location: 'Tboung Khmum province',
    period: '2023',
    description: [
    'Teach local children in the village',
    'Prepare documents for the next lessons',
    'Helped organize community teaching sessions'],

    current: false
  }];

  return (
    <section
      id="experience"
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
            Career Path
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mt-2 transition-colors">
            Work Experience
          </h2>
          <div className="w-20 h-1.5 bg-pink-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-pink-100 dark:bg-slate-700 transition-colors"></div>

          {experiences.map((exp, index) =>
          <motion.div
            key={exp.id}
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
              delay: index * 0.2
            }}
            className={`relative flex items-start mb-12 md:mb-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>

              {/* Dot on timeline */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-white dark:border-slate-900 shadow-md z-10 mt-1.5 transition-colors"></div>

              {/* Content Card */}
              <div
              className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-all duration-300 hover:border-pink-100 dark:hover:border-slate-600 group">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300 transition-colors">
                      <Calendar size={12} className="mr-1.5" />
                      {exp.period}
                    </span>
                    {exp.current &&
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-100 dark:border-green-800 transition-colors">
                        Current
                      </span>
                  }
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center text-gray-500 dark:text-slate-400 text-sm mb-4 mt-1 transition-colors">
                    <Briefcase size={14} className="mr-1.5" />
                    {exp.company} • {exp.location}
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((item, i) =>
                  <li
                    key={i}
                    className="flex items-start text-gray-600 dark:text-slate-300 text-sm transition-colors">

                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-pink-300 dark:bg-pink-500 rounded-full flex-shrink-0"></span>
                        {item}
                      </li>
                  )}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}