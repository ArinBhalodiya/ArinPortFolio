import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FAQItem = {
  id: number;
  question: string;
  answer: string;
};

const FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "WHAT SERVICES DO YOU OFFER?",
    answer: "I offer a comprehensive range of design services including UI/UX design, web design, mobile app design, brand identity, and design systems. I work closely with clients to understand their goals and deliver custom solutions that align with their vision and business objectives."
  },
  {
    id: 2,
    question: "HOW DOES THE DESIGN PROCESS WORK?",
    answer: "My design process typically follows these steps: Discovery & Research → Strategy & Planning → Design & Iteration → Development Handoff → Support. I believe in collaborative design, so you'll be involved throughout the entire process with regular check-ins and presentations."
  },
  {
    id: 3,
    question: "HOW LONG DOES A PROJECT USUALLY TAKE?",
    answer: "Project timelines vary depending on scope and complexity. A typical website design takes 4-6 weeks, while larger projects like full product design or brand identity can take 8-12 weeks. I'll provide a detailed timeline during our initial consultation based on your specific requirements."
  },
  {
    id: 4,
    question: "WHAT DO I NEED TO PROVIDE BEFORE STARTING A PROJECT?",
    answer: "To get started, I'll need information about your business goals, target audience, brand guidelines (if available), content and assets, competitor examples, and any specific requirements or preferences. During our kickoff meeting, we'll discuss everything in detail to ensure we're aligned."
  },
  {
    id: 5,
    question: "DO YOU OFFER REVISIONS?",
    answer: "Yes! I include revision rounds in all my projects to ensure you're completely satisfied with the final result. The number of revisions depends on the project package, but I'm committed to delivering designs that exceed your expectations while staying within scope."
  },
  {
    id: 6,
    question: "HOW DO I GET STARTED?",
    answer: "Getting started is easy! Simply reach out through the contact form or email me directly. We'll schedule a free consultation call to discuss your project, goals, and timeline. After that, I'll send you a proposal with pricing and next steps. Once approved, we'll kick off the project!"
  }
];

const FrequentlyAskQuestion = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Side - Heading */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <h2 
                className="text-4xl md:text-5xl font-antonio lg:text-5xl font-bold tracking-tight text-[#303030] uppercase mb-6"
                style={{ lineHeight: 1.1, fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                FREQUENTLY ASKED
              </h2>
              <h2 
                className="text-4xl md:text-5xl font-antonio lg:text-5xl font-bold tracking-tight text-[#303030] uppercase mb-6"
                style={{ lineHeight: 1.1, fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                QUESTIONS
              </h2>
              
              <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
                Here are answers to some of the most common questions I receive as a freelance designer. If you don't see your question here, feel free to reach out—I'm happy to help!
              </p>
            </div>
          </div>

          {/* Right Side - Accordion */}
          <div className="lg:col-span-6">
            <div className="space-y-0">
              {FAQ_DATA.map((faq, index) => {
                const isOpen = openId === faq.id;
                
                return (
                  <motion.div
                    key={faq.id}
                     className={`border-b transition-all duration-300 ${isOpen ? 'border-b-1 border-[#5E67E6]' : 'border-gray-200'}`}
                    initial={false}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full py-6 flex items-start justify-between gap-4 text-left group"
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <span 
                          className={`text-lg font-semibold transition-colors duration-300 ${
                            isOpen ? 'text-[#5E67E6]' : 'text-gray-900'
                          }`}
                        >
                          {index + 1}.
                        </span>
                        <h3 
                          className={`text-lg md:text-xl font-semibold tracking-tight transition-colors duration-300 ${
                            isOpen ? 'text-[#5E67E6]' : 'text-gray-900'
                          }`}
                          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                        >
                          {faq.question}
                        </h3>
                      </div>
                      
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="flex-shrink-0 mt-1"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`transition-colors duration-300 ${
                            isOpen ? 'text-[#5E67E6]' : 'text-gray-900'
                          }`}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ 
                            height: "auto", 
                            opacity: 1,
                            transition: {
                              height: { duration: 0.3, ease: "easeInOut" },
                              opacity: { duration: 0.2, delay: 0.1 }
                            }
                          }}
                          exit={{ 
                            height: 0, 
                            opacity: 0,
                            transition: {
                              height: { duration: 0.3, ease: "easeInOut" },
                              opacity: { duration: 0.2 }
                            }
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-10">
                            <p className="text-gray-600 text-base leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrequentlyAskQuestion;