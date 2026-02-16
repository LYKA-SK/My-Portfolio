import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Users } from 'lucide-react';
export function VolunteerSection() {
  const volunteers = [
  {
    role: 'Monitor in winter camp',
    org: "Pour un Sourire d'Enfant (PSE)",
    year: '2024',
    tasks: [
    'Watch children aged 5 years and under',
    'Manage 50 children per day',
    "Learn from children's activities",
    'Prepared food and feeding']

  },
  {
    role: 'Teacher in PANTSONE girl',
    org: 'PSE',
    year: '2024',
    tasks: [
    'Teaching letters',
    'Teaching numbers',
    'Monitor learning activities']

  }];

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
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
            Community
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mt-2 transition-colors">
            Volunteer Experience
          </h2>
          <div className="w-20 h-1.5 bg-pink-400 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {volunteers.map((vol, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.2
            }}
            className="bg-gradient-to-br from-pink-50 to-white dark:from-slate-800 dark:to-slate-800 p-8 rounded-3xl border border-pink-100 dark:border-slate-700 shadow-sm transition-all duration-300">

              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm text-pink-500 dark:text-pink-400 transition-colors">
                  {index === 0 ?
                <HeartHandshake size={24} /> :

                <Users size={24} />
                }
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg transition-colors">
                    {vol.role}
                  </h3>
                  <p className="text-pink-500 dark:text-pink-400 text-sm font-medium transition-colors">
                    {vol.org} • {vol.year}
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {vol.tasks.map((task, i) =>
              <li
                key={i}
                className="flex items-center text-gray-600 dark:text-slate-300 transition-colors">

                    <span className="w-2 h-2 bg-pink-300 dark:bg-pink-500 rounded-full mr-3"></span>
                    {task}
                  </li>
              )}
              </ul>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}