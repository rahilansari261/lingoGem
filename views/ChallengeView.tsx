import React, { useState, useEffect } from 'react';
import { ViewState, Challenge, ChallengeType, Option } from '../types';
import Button from '../components/Button';
import { generateLessonChallenges } from '../services/geminiService';
import { X, CheckCircle, ArrowLeft, Loader2, Volume2 } from 'lucide-react';

interface ChallengeViewProps {
  onBack: () => void;
  onComplete: (stars: number) => void;
  topic: string;
}

const ChallengeView: React.FC<ChallengeViewProps> = ({ onBack, onComplete, topic }) => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sentenceOrder, setSentenceOrder] = useState<string[]>([]);
  const [status, setStatus] = useState<'loading' | 'active' | 'success' | 'error'>('loading');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const loadChallenges = async () => {
      setStatus('loading');
      // In a real app, language would be dynamic
      const generated = await generateLessonChallenges(topic, 'Spanish');
      setChallenges(generated);
      setStatus('active');
    };
    loadChallenges();
  }, [topic]);

  useEffect(() => {
    if (challenges.length > 0) {
      setProgress(((currentIndex) / challenges.length) * 100);
    }
  }, [currentIndex, challenges.length]);

  const currentChallenge = challenges[currentIndex];

  const handleSelectOption = (id: string) => {
    if (status !== 'active') return;
    setSelectedOption(id);
  };

  const handleWordToggle = (id: string) => {
    if (status !== 'active') return;
    if (sentenceOrder.includes(id)) {
      setSentenceOrder(sentenceOrder.filter(itemId => itemId !== id));
    } else {
      setSentenceOrder([...sentenceOrder, id]);
    }
  };

  const handleCheck = () => {
    let isCorrect = false;

    if (currentChallenge.type === ChallengeType.SELECT_MATCH || currentChallenge.type === ChallengeType.FILL_BLANK) {
      isCorrect = selectedOption === currentChallenge.correctOptionId;
    } else if (currentChallenge.correctOrder) {
      // Compare arrays
      isCorrect = JSON.stringify(sentenceOrder) === JSON.stringify(currentChallenge.correctOrder);
    }

    setStatus(isCorrect ? 'success' : 'error');
  };

  const handleNext = () => {
    if (currentIndex < challenges.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setSentenceOrder([]);
      setStatus('active');
    } else {
      onComplete(3); // Completed with 3 stars mock
    }
  };

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white text-lingo-green">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <p className="font-bold text-xl text-gray-400">Loading lesson...</p>
      </div>
    );
  }

  const isSentenceType = currentChallenge.type === ChallengeType.TRANSLATE_TO_TARGET || currentChallenge.type === ChallengeType.TRANSLATE_TO_SOURCE;
  const isSelectionDisabled = status === 'success' || status === 'error';

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white">
      {/* Header */}
      <div className="px-4 py-6 flex items-center gap-4">
        <button onClick={onBack} className="text-gray-400 hover:text-gray-600">
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-lingo-green transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-24 overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-700 mb-8">
          {currentChallenge.type === ChallengeType.TRANSLATE_TO_TARGET && "Translate this sentence"}
          {currentChallenge.type === ChallengeType.SELECT_MATCH && "Select the correct meaning"}
          {currentChallenge.type === ChallengeType.FILL_BLANK && "Fill in the blank"}
        </h2>

        {/* Question Area */}
        <div className="mb-8 flex items-start gap-4">
            {/* Mascot / Speaker */}
            <div className="mt-1">
                <div className="p-3 rounded-xl bg-lingo-blue text-white cursor-pointer hover:bg-lingo-blue-dark transition-colors">
                     <Volume2 className="w-6 h-6" />
                </div>
            </div>
            
            {/* Bubble */}
            <div className="border-2 border-gray-200 rounded-2xl p-4 relative bg-white">
                 <div className="absolute top-4 -left-2 w-4 h-4 bg-white border-l-2 border-b-2 border-gray-200 transform rotate-45"></div>
                 <p className="text-lg text-gray-700 font-medium">{currentChallenge.question}</p>
            </div>
        </div>

        {/* Interaction Area */}
        {isSentenceType ? (
          <div className="space-y-8">
            {/* Sentence Builder Area */}
            <div className="min-h-[80px] border-b-2 border-gray-200 flex flex-wrap gap-2 pb-2">
                {sentenceOrder.map(id => {
                    const opt = currentChallenge.options.find(o => o.id === id);
                    return opt ? (
                         <button 
                            key={`selected-${id}`}
                            onClick={() => handleWordToggle(id)}
                            className="bg-white border-2 border-gray-200 border-b-4 rounded-xl px-4 py-2 font-bold text-gray-700 text-sm"
                            disabled={isSelectionDisabled}
                         >
                            {opt.text}
                         </button>
                    ) : null;
                })}
            </div>

            {/* Word Bank */}
            <div className="flex flex-wrap gap-2 justify-center">
                 {currentChallenge.options.map(option => {
                     const isSelected = sentenceOrder.includes(option.id);
                     return (
                        <button
                            key={option.id}
                            onClick={() => handleWordToggle(option.id)}
                            className={`
                                rounded-xl px-4 py-2 font-bold text-sm transition-all
                                ${isSelected 
                                    ? 'bg-gray-200 text-transparent border-2 border-gray-200 pointer-events-none' 
                                    : 'bg-white border-2 border-gray-200 border-b-4 text-gray-700 active:border-b-2 active:translate-y-0.5'
                                }
                            `}
                            disabled={isSelectionDisabled && !isSelected}
                        >
                            {option.text}
                        </button>
                     );
                 })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {currentChallenge.options.map((option) => (
              <div 
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                className={`
                  p-4 rounded-2xl border-2 border-b-4 cursor-pointer transition-all flex items-center justify-between
                  ${selectedOption === option.id 
                    ? 'border-lingo-blue bg-lingo-blue/10 text-lingo-blue-dark' 
                    : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                  }
                  ${isSelectionDisabled ? 'pointer-events-none' : ''}
                `}
              >
                <span className="font-bold text-lg">{option.text}</span>
                {selectedOption === option.id && <div className="w-4 h-4 bg-lingo-blue rounded-full" />}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Area - Sticky */}
      <div className={`
        fixed bottom-0 left-0 right-0 p-4 border-t-2 
        ${status === 'success' ? 'bg-[#d7ffb8] border-[#d7ffb8] text-lingo-green-dark' : 
          status === 'error' ? 'bg-[#ffdfe0] border-[#ffdfe0] text-lingo-red-dark' : 'bg-white border-gray-200'}
        transition-colors duration-300 max-w-md mx-auto
      `}>
        <div className="flex justify-between items-center mb-4 px-2">
            {status === 'success' && (
                <div className="flex items-center gap-2 font-extrabold text-xl animate-bounce">
                    <div className="bg-white rounded-full p-1"><CheckCircle className="w-8 h-8 fill-lingo-green text-white" /></div>
                    Nice job!
                </div>
            )}
            {status === 'error' && (
                <div className="flex items-center gap-2 font-extrabold text-xl animate-shake">
                    <div className="bg-white rounded-full p-1"><X className="w-8 h-8 fill-lingo-red text-white" /></div>
                    Correct Answer: {
                        isSentenceType 
                            ? currentChallenge.correctOrder?.map(id => currentChallenge.options.find(o => o.id === id)?.text).join(' ')
                            : currentChallenge.options.find(o => o.id === currentChallenge.correctOptionId)?.text
                    }
                </div>
            )}
        </div>

        <Button 
            fullWidth 
            size="lg"
            variant={status === 'error' ? 'danger' : status === 'success' ? 'primary' : 'primary'} // Keep primary for "Check" state generally, but change color for error state next button
            className={status === 'success' ? '!bg-lingo-green !border-lingo-green-dark' : status === 'error' ? '!bg-lingo-red !border-lingo-red-dark' : ''}
            onClick={status === 'active' ? handleCheck : handleNext}
            disabled={status === 'active' && !selectedOption && sentenceOrder.length === 0}
        >
            {status === 'active' ? 'Check' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};

export default ChallengeView;
