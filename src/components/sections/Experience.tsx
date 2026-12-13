'use client'
import React from 'react'
import { motion } from "framer-motion";
import { Certificate } from 'node:crypto';
import Image from 'next/image';

interface Experiences {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string;
  tags: string[];
  icon: string;
  type: string; 
}

const experience: Experiences[] = [
  {id: "1",
  title: "Incoming Software Engineering Intern",
  company: "PayPal",
  duration: "Summer 2027", 
  description: "",
  tags: ["Java", "TypeScript", "Spring Boot", "Node.js", "GraphQL"],
  icon: "/images/paypal.png",
  type: "work"},
  {id: "2",
  title: "Undergraduate Research Assistant",
  company: "UIUC Siebel School of Computer Science - Angrave Lab",
  duration: "August 2026 - Present", 
  description: "",
  tags: ["Python", "TypeScript", "WebSockets", "Multi-Platform Systems", "Augmented Reality"],
  icon: "/images/uiuc.png",
  type: "work"},
  {id: "3",
  title: "Software Engineering Intern",
  company: "University of Illinois Chicago",
  duration: "June 2025 - August 2025", 
  description: "",
  tags: ["Python", "OpenCV", "Computer Vision", "Automation"],
  icon: "/images/uic.jpg",
  type: "work"},
  {id: "4",
  title: "Freelance Software Engineer",
  company: "AiC Company",
  duration: "March 2024 - August 2024", 
  description: "",
  tags: ["Javascript", "Node.js", "PostgreSQL", "AWS", "Stripe API"],
  icon: "/images/aic.jpg",
  type: "work"},
  {id: "5",
  title: "SIG AI Project Lead",
  company: "UIC Association for Computing Machinery",
  duration: "October 2024 - December 2024", 
  description: "For the sentiment analysis AI project, I led a team of four to create an analyzer using the RoBERTa Python model, accessible through the Hugging Face Transformers library. Processed amazon reviews, applied machine learning, and integrated the google translate API for multilingual support.",
  tags: ["Python", "Machine Learning", "NLP", "APIs", "Transformers"],
  icon: "/images/acm.jpg",
  type: "club"},
]

const Experience = () => {
    const workExperiences = experience.filter(p => p.type === "work");
    const clubExperiences = experience.filter(p => p.type === "club");

    return (
        <section id="experience" className="min-h-screen py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience</h2>
                    <p className="text-xl text-left mb-2"><b>Work:</b></p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                        {workExperiences.map((exp, index) => (
                            <ExperienceCard key={exp.id} exp={exp} index={index} />
                        ))}
                    </div>
                    <p className="text-xl text-left mb-2 mt-2"><b>Club:</b></p>
                    <div className="grid grid-cols-1 gap-6">
                        {clubExperiences.map((exp, index) => (
                            <ExperienceCard key={exp.id} exp={exp} index={index} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

const ExperienceCard = ({exp, index}: {exp: Experiences, index: number}) => { 
    return (
        <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-all border border-white flex flex-col h-full"
            >
              <div className="flex gap-4 mb-4">
                <div className="shrink-0">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                    <Image
                      src={exp.icon}
                      alt={exp.company}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="grow min-w-0">
                  <h3 className="text-base font-bold text-white text-left leading-snug">{exp.title}</h3>
                  <p className="text-gray-400 text-sm text-left">{exp.company}</p>
                  <p className="text-xs text-gray-500 text-left mt-0.5">{exp.duration}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed text-left text-sm grow">{exp.description}</p>

              <div className="flex gap-2 flex-wrap mt-auto">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white text-black font-medium text-xs rounded-full border border-blue-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
        </motion.div>
    )
}
export default Experience
