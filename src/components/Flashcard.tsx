import React from 'react';

interface FlashcardProps {
  question: string;
  answer: string;
  showAnswer: boolean;
}

const Flashcard: React.FC<FlashcardProps> = ({
  question,
  answer,
  showAnswer,
}) => {
  return (
    <div className={`flashcard ${showAnswer ? 'flipped' : ''}`}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <div className="flashcard-question">{question}</div>
        </div>
        <div className="flashcard-back">
          <div className="flashcard-answer">{answer}</div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;