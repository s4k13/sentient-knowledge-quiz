import React from 'react';

interface QuizQuestionProps {
  question: string;
  options: string[];
  onAnswer: (answer: string) => void;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({ question, options, onAnswer }) => {
  return (
    <div className='p-4 bg-white shadow rounded-md'>
      <h2 className='text-xl font-bold mb-4'>{question}</h2>
      <div className='grid grid-cols-1 gap-2'>
        {options.map((opt, index) => (
          <button
            key={index}
            onClick={() => onAnswer(opt)}
            className='p-2 bg-blue-500 text-white rounded hover:bg-blue-600'
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizQuestion;
