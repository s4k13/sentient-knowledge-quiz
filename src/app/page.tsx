"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../assets/sentient-logo.png";

interface Question {
  question: string;
  options: string[];
  answer: string;
}

export default function QuizPage() {
  const [username, setUsername] = useState("");
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);

  const questions: Question[] = [
    { question: "What is the main mission of Sentient Foundation?", options: ["Make AI only for big companies", "Make AI accessible, community-built and community-owned", "Only blockchain financial products", "Limit AI to research institutes"], answer: "Make AI accessible, community-built and community-owned" },
    { question: "In which year was Sentient Foundation established?", options: ["2022", "2023", "2024", "2025"], answer: "2024" },
    { question: "How much initial funding did Sentient Foundation receive?", options: ["$50M", "$85M", "$120M", "$200M"], answer: "$85M" },
    { question: "Who is the major investor of Sentient Foundation?", options: ["Andreessen Horowitz", "Sequoia Capital", "Peter Thiel's Founders Fund", "SoftBank"], answer: "Peter Thiel's Founders Fund" },
    { question: "What is the full form of GRID?", options: ["Global Real-time Intelligent Data", "Generalized Recurrent Integrated Development", "World's Largest Network of Intelligence", "Graph-Based Real-time Distributed"], answer: "World's Largest Network of Intelligence" },
    { question: "What are the main components of GRID?", options: ["Only a single model", "Agents, models, data, tools, compute", "Only blockchain nodes", "Only cloud storage"], answer: "Agents, models, data, tools, compute" },
    { question: "What is the first step in query processing in GRID?", options: ["Output generation", "Split query and route to correct agent", "Encrypt data", "Fine-tune model"], answer: "Split query and route to correct agent" },
    { question: "What does 'Loyal AI' mean?", options: ["AI works only for one company", "AI that is community-built, aligned, and owned", "AI trained only on government data", "AI that works offline only"], answer: "AI that is community-built, aligned, and owned" },
    { question: "What is the full form of OML?", options: ["Open-Model-Library", "Open, Monetizable, and Loyal", "Open-Machine-Learning", "Open-Meta-Logic"], answer: "Open, Monetizable, and Loyal" },
    { question: "Which technology is used in OML 1.0?", options: ["Quantum encryption", "Fingerprinting technology", "GAN-based image generation", "Reverse-proxy architecture"], answer: "Fingerprinting technology" },
    { question: "On which platform is Dobby 70B Unhinged model available?", options: ["GitHub", "Hugging Face", "AWS Marketplace", "Google Colab"], answer: "Hugging Face" },
    { question: "What is the main goal of Dobby 8B Leashed model?", options: ["Only enterprise-grade AI", "High-performance AI open-sourced", "Only game development", "Only image generation"], answer: "High-performance AI open-sourced" },
    { question: "Primary function of Sentient Protocol v1?", options: ["Data-center optimization", "Monetization of fingerprinted models", "Blockchain consensus upgrade", "Cloud-storage security"], answer: "Monetization of fingerprinted models" },
    { question: "Main use of $SENT token?", options: ["Only trading", "Fund artifacts and reward via staking", "Buy NFTs", "Pay gas fees"], answer: "Fund artifacts and reward via staking" },
    { question: "Two main benefits of $SENT staking?", options: ["Only voting power", "Share of token emission and reward earning", "Free airdrop tokens", "Only gas fee discount"], answer: "Share of token emission and reward earning" },
    { question: "Main entry-point URL of Sentient Chat?", options: ["https://chat.sentient.ai/", "https://sentient.xyz/", "https://chat.sentient.xyz/", "https://grid.sentient.xyz/"], answer: "https://chat.sentient.xyz/" },
    { question: "Approximately how many partner integrations in GRID?", options: ["20", "50", "110+", "200"], answer: "110+" },
    { question: "Which Web2 partner is not in GRID?", options: ["Napkin", "Exa", "Caldo", "The Graph"], answer: "The Graph" },
    { question: "Which Web3 partner is not in GRID?", options: ["Kaito", "Messari Co-Pilot", "The Graph", "Napkin"], answer: "Napkin" },
    { question: "Main principle of 'Open AI Economy'?", options: ["Benefit only VC-funded companies", "Make AI builders key participants via stake-based rewards", "Limit AI to academic use", "Only for gaming"], answer: "Make AI builders key participants via stake-based rewards" },
    { question: "Which co-founder is not part of Sentient Foundation?", options: ["Pramod Viswanath", "Himanshu Tyagi", "Sandeep Nailwal", "Elon Musk"], answer: "Elon Musk" },
    { question: "Who is 'Head of Product'?", options: ["Abhishek Saxena", "Oleg Golev", "Antonio Knez", "Antonio Knez"], answer: "Oleg Golev" },
    { question: "Who is 'Head of Operations'?", options: ["Vivek Kolli", "Sachi Kamiya", "Antonio Knez", "Antonio Knez"], answer: "Sachi Kamiya" },
    { question: "Official discourse forum URL?", options: ["https://forum.sentient.ai/", "https://community.sentient.xyz/", "https://openagi.discourse.group/", "https://forum.openagi.com/"], answer: "https://openagi.discourse.group/" },
    { question: "Main purpose of 'ROMA' framework?", options: ["Image generation", "Build hierarchical multi-agent systems", "Only data storage", "Blockchain consensus"], answer: "Build hierarchical multi-agent systems" },
    { question: "Current status of 'Open Deep Search (ODS)'?", options: ["Running in production", "Development phase (not deployed)", "Project closed", "Research only"], answer: "Development phase (not deployed)" },
    { question: "Main feature of Dobby Mini-Leashed-Llama-3.1-8B?", options: ["Only image generation", "Leashed (Moderated) version", "Unhinged (Free) version", "Only text-to-speech"], answer: "Leashed (Moderated) version" },
    { question: "Main benefit of 'Fingerprinting' technology?", options: ["Easy copy-paste of models", "Restrict model usage to licensed users", "Increase model speed", "Only offline use"], answer: "Restrict model usage to licensed users" },
    { question: "Purpose of Sentient Chat?", options: ["Just messaging", "AI assistant & conversation", "Only gaming", "Only analytics"], answer: "AI assistant & conversation" },
    { question: "Which token is used for rewards and staking?", options: ["$BTC", "$ETH", "$SENT", "$SOL"], answer: "$SENT" } // 30th
  ];

  const optionLabels = ["A", "B", "C", "D"];

  useEffect(() => {
    if (!started || showScore) return;
    if (timeLeft === 0) {
      nextQuestion();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, started, showScore]);

  const handleStart = () => {
    if (username.trim() === "") return alert("Please enter your name");
    setStarted(true);
  };

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    if (option === questions[currentQ].answer) setScore(score + 1);
    setTimeout(() => nextQuestion(), 1000);
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setTimeLeft(15);
    if (currentQ + 1 < questions.length) setCurrentQ(currentQ + 1);
    else setShowScore(true);
  };

  const handleShareTwitter = () => {
    const tweet = encodeURIComponent(
      `🎉 Wow! I just scored ${score}/${questions.length} in the Sentient Quiz! 🤖💡\n\nTest your AI knowledge and join the innovative community! 🌐🚀\n\nBig thanks to @SentientAGI for amazing AI initiatives! $SENT #SentientAI #Crypto #SENT #OpenAI`
    );
    window.open(`https://twitter.com/intent/tweet?text=${tweet}`, "_blank");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
      <Image src={logo} alt="Sentient Logo" className="absolute top-0 left-0 w-full h-full object-cover opacity-20 z-0" />

      {!started ? (
        <div className="bg-white p-8 rounded shadow-md z-10 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-black">Enter your name to start Quiz</h1>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-2 rounded w-full mb-4 text-black border-gray-300"
            placeholder="Enter your name"
          />
          <button onClick={handleStart} className="bg-blue-500 text-white p-2 rounded w-full hover:bg-blue-600">
            Start Quiz
          </button>
        </div>
      ) : showScore ? (
        <div className="bg-white p-8 rounded shadow-md z-10 text-center w-full max-w-md">
          <h2 className="text-2xl font-bold text-black">Quiz Finished! 🎉</h2>
          <p className="text-xl mt-2 text-black">Your Score: {score} / {questions.length}</p>
          <button onClick={handleShareTwitter} className="mt-4 bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Share on Twitter 🐦
          </button>
        </div>
      ) : (
        <div className="z-10 w-full max-w-md p-6 bg-white bg-opacity-90 backdrop-blur-md rounded shadow-md">
          <div className="flex justify-between mb-4 text-lg font-semibold">
            <span className="text-black">{username}</span>
            <span className="text-black">Score: {score}</span>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-black font-medium">Question {currentQ + 1} of {questions.length}</span>
              <span className="font-semibold text-red-500">Time Left: {timeLeft}s</span>
            </div>
            <h2 className="text-xl text-black">{questions[currentQ].question}</h2>
          </div>
          
          <div className="grid gap-3">
            {questions[currentQ].options.map((opt, index) => {
              let bgColor = "bg-blue-500";
              if (selectedOption) {
                if (opt === questions[currentQ].answer) bgColor = "bg-green-500";
                else if (opt === selectedOption) bgColor = "bg-red-500";
                else bgColor = "bg-gray-400";
              }
              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(opt)}
                  className={`${bgColor} text-white p-3 rounded w-full hover:opacity-80 flex items-start`}
                  disabled={!!selectedOption}
                >
                  <span className="font-bold mr-3">{optionLabels[index]}.</span>
                  <span className="text-left">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
