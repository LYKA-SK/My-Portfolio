import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Layout,
  Server,
  Settings,
  Terminal } from
'lucide-react';
export function SkillsSection() {
  const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Layout className="w-6 h-6 text-pink-500 dark:text-pink-400" />,
    skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Vue.js',
    'Next.js',
    'Tailwind CSS']

  },
  {
    title: 'Backend Development',
    icon: <Server className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
    skills: ['Node.js', 'Express', 'Java Spring Boot', 'RESTful APIs']
  },
  {
    title: 'Database',
    icon: <Database className="w-6 h-6 text-blue-500 dark:text-blue-400" />,
    skills: ['SQL', 'NoSQL', 'MongoDB', 'Relational DB']
  },
  {
    title: 'Tools & DevOps',
    icon:
    <Settings className="w-6 h-6 text-orange-500 dark:text-orange-400" />,

    skills: ['Docker', 'GitHub', 'Figma', 'VS Code', 'Postman']
  }];

  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  return (
    <section
      id="skills"
      className="py-20 bg-pink-50/50 dark:bg-slate-800/50 transition-colors duration-300">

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
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mt-2 transition-colors">
            Technical Skills
          </h2>
          <div className="w-20 h-1.5 bg-pink-400 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors">
            A comprehensive toolkit of modern technologies I use to build
            scalable and user-friendly applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {skillCategories.map((category, index) =>
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-pink-100/50 dark:border-slate-700">

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded-xl transition-colors">
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-800 dark:text-slate-100 text-lg transition-colors">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) =>
              <span
                key={idx}
                className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 text-sm rounded-lg font-medium hover:border-pink-300 dark:hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 transition-colors cursor-default">

                    {skill}
                  </span>
              )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}