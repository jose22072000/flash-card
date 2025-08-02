import React, { useState } from 'react';
import Flashcard from './Flashcard';
import ProgressBar from './ProgressBar';

interface Card {
  question: string;
  answer: string;
}

const initialCards: Card[] = [
  { question: 'What is React?', answer: 'A JavaScript library for building user interfaces.' },
  { question: 'What is JSX?', answer: 'A syntax extension for JavaScript, used with React to describe what the UI should look like.' },
  { question: 'What is a component?', answer: 'Independent, reusable bits of code. They serve the same purpose as JavaScript functions, but work in isolation and return HTML.' },
  { question: 'What is state in React?', answer: 'An object that holds some information that may change over the lifetime of the component.' },
  { question: 'What are props in React?', answer: 'Short for properties, they are a way of passing data from parent to child components.' },
];

const FlashcardApp: React.FC = () => {
  const [cards] = useState<Card[]>(initialCards);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
  };

  const handlePrev = () => {
    setShowAnswer(false);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + cards.length) % cards.length);
  };

  const handleFlip = () => {
    setShowAnswer((prev) => !prev);
  };

  return (
    <div className="flashcard-app">
      <h1>Flashcard App</h1>
      <ProgressBar current={currentIndex + 1} total={cards.length} />
      {currentCard && (
        <Flashcard
          question={currentCard.question}
          answer={currentCard.answer}
          showAnswer={showAnswer}
        />
      )}
      <div className="controls">
        <button onClick={handlePrev}>Previous</button>
        <button onClick={handleFlip}>Flip</button>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
};

export default FlashcardApp;