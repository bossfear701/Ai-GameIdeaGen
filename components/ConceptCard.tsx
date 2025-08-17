
import React from 'react';

interface ConceptCardProps {
  title: string;
  icon: React.ReactNode;
  content: string | string[];
}

const ConceptCard: React.FC<ConceptCardProps> = ({ title, icon, content }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-purple-500/10 hover:border-purple-600 transition-all duration-300 h-full flex flex-col">
      <div className="flex items-center mb-4">
        <div className="text-purple-400 mr-4">{icon}</div>
        <h2 className="text-2xl font-bold text-gray-100">{title}</h2>
      </div>
      <div className="text-gray-300 text-base leading-relaxed flex-grow">
        {Array.isArray(content) ? (
          <ul className="list-disc list-inside space-y-2">
            {content.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
};

export default ConceptCard;
