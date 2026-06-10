import React, { useState } from 'react';

// Centralized team data organized by category departments
const teamCategories = {
  'Tech Wizards': [
    { name: 'Rahul Singh', role: 'Backend', initials: 'RS', color: 'bg-[#FF7A00]' },
    { name: 'Priya Kapoor', role: 'Full Stack', initials: 'PK', color: 'bg-[#7B3FE4]' },
    { name: 'Vikram Tiwari', role: 'Mobile', initials: 'VT', color: 'bg-[#3B82F6]' },
    { name: 'Arjun Kumar', role: 'DevOps', initials: 'AK', color: 'bg-[#00B074]' },
    { name: 'Nisha Joshi', role: 'Frontend', initials: 'NJ', color: 'bg-[#EC4899]' },
  ],
  'Growth Hustlers': [
    { name: 'Amit Sharma', role: 'Growth Lead', initials: 'AS', color: 'bg-[#EF4444]' },
    { name: 'Riya Verma', role: 'Marketing', initials: 'RV', color: 'bg-[#10B981]' },
  ],
  'Design Crew': [
    { name: 'Karan Malhotra', role: 'UI/UX Designer', initials: 'KM', color: 'bg-[#F59E0B]' },
    { name: 'Sana Khan', role: 'Visual Designer', initials: 'SK', color: 'bg-[#6366F1]' },
  ],
  'Campus Ops': [
    { name: 'Rohan Gupta', role: 'Operations', initials: 'RG', color: 'bg-[#14B8A6]' },
    { name: 'Divya Nair', role: 'Community Manager', initials: 'DN', color: 'bg-[#84CC16]' },
  ]
};

export default function TeamSection() {
  // State management to track active tab category string
  const [activeTab, setActiveTab] = useState('Tech Wizards');

  return (
    <section className="w-full bg-white py-16 px-4 font-sans select-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Section Heading Label Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-8 text-center tracking-tight">
          Meet the Stulo Team
        </h2>

        {/* Categories Tab Pill Navigation Button Rows */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-2xl">
          {Object.keys(teamCategories).map((category) => {
            const isSelected = activeTab === category;
            return (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#0F172A] text-white shadow-md'
                    : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-300 hover:text-gray-600'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Flex/Grid Profile Card Layout Render wrapper container */}
        <div className="w-full flex flex-col items-center justify-center gap-12">
          
          {/* Top Row: Max 3 item center profiles box alignment row layout */}
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 w-full">
            {teamCategories[activeTab].slice(0, 3).map((member, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center text-center group transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Profile Circle Monogram */}
                <div className={`w-24 h-24 rounded-full ${member.color} text-white flex items-center justify-center text-2xl font-bold tracking-wider shadow-md mb-4`}>
                  {member.initials}
                </div>
                {/* Meta Copy details strings */}
                <h3 className="text-base font-bold text-gray-900 leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-gray-400 mt-0.5">
                  {member.role}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row: Renders items remaining elements dynamically balanced matching design */}
          {teamCategories[activeTab].length > 3 && (
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 w-full">
              {teamCategories[activeTab].slice(3).map((member, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center text-center group transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Profile Circle Monogram */}
                  <div className={`w-24 h-24 rounded-full ${member.color} text-white flex items-center justify-center text-2xl font-bold tracking-wider shadow-md mb-4`}>
                    {member.initials}
                  </div>
                  {/* Meta Copy details strings */}
                  <h3 className="text-base font-bold text-gray-900 leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-gray-400 mt-0.5">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}