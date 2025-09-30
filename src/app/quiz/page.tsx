import React from 'react';

export default function QuizPage() {
  return (
    <main 
      className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/sentient-logo.png')" }}
    >
      <div className='p-4 bg-white bg-opacity-80 shadow rounded-md'>
        <h1 className="text-2xl font-bold mb-4">Sentient Knowledge Quiz</h1>
        {/* Yahan quiz questions ya buttons add karo */}
      </div>
    </main>
  );
}
