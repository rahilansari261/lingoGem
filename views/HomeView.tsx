import React, { useEffect, useRef } from 'react';
import { ViewState, Lesson } from '../types';
import Button from '../components/Button';
import { Star, Check, Lock, Gift } from 'lucide-react';

interface HomeViewProps {
  onChangeView: (view: ViewState) => void;
  onSelectLesson: (lesson: Lesson) => void;
  lessons: Lesson[];
}

const HomeView: React.FC<HomeViewProps> = ({ onChangeView, onSelectLesson, lessons }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest unlocked lesson
  useEffect(() => {
    if (containerRef.current) {
      // Logic to scroll could go here
    }
  }, []);

  return (
    <div className="pb-24 pt-4 px-4 max-w-md mx-auto min-h-screen bg-white">
      <div className="flex flex-col items-center space-y-8 relative" ref={containerRef}>
        
        {/* Unit Header */}
        <div className="w-full bg-lingo-green text-white p-4 rounded-2xl mb-6 flex justify-between items-center shadow-lg transform hover:scale-[1.02] transition-transform">
          <div>
            <h2 className="text-xl font-extrabold">Unit 1</h2>
            <p className="text-lingo-green-dark opacity-90 font-medium">Intro to Spanish</p>
          </div>
          <Gift className="w-8 h-8 animate-pulse" />
        </div>

        {/* Path Logic */}
        {lessons.map((lesson, index) => {
          // Simple zig-zag layout logic based on index
          const offset = index % 2 === 0 ? '0px' : index % 4 === 1 ? '40px' : '-40px';
          const isCurrent = !lesson.isLocked && !lesson.isCompleted;
          
          return (
            <div 
              key={lesson.id} 
              className="relative flex flex-col items-center"
              style={{ transform: `translateX(${offset})` }}
            >
              {/* Connector Line (Design Only) */}
              {index < lessons.length - 1 && (
                <div className="absolute top-1/2 left-1/2 w-2 h-24 bg-gray-200 -z-10 rounded-full origin-top transform translate-y-8 -translate-x-1" />
              )}

              <div className="relative group">
                {/* Floating crown for completed lessons */}
                {lesson.isCompleted && (
                  <div className="absolute -top-6 -right-2 text-lingo-yellow drop-shadow-sm z-10">
                     <Star className="w-8 h-8 fill-current" />
                  </div>
                )}

                {/* Main Circle Button */}
                <button
                  onClick={() => !lesson.isLocked && onSelectLesson(lesson)}
                  className={`
                    w-20 h-20 rounded-full flex items-center justify-center border-b-8 transition-all
                    ${lesson.isLocked 
                      ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed' 
                      : lesson.isCompleted 
                        ? 'bg-lingo-yellow border-lingo-yellow-dark text-white'
                        : 'bg-lingo-green border-lingo-green-dark text-white active:border-b-0 active:translate-y-2'
                    }
                  `}
                >
                  {lesson.isLocked ? (
                    <Lock className="w-8 h-8 opacity-50" />
                  ) : lesson.isCompleted ? (
                    <Check className="w-10 h-10" strokeWidth={4} />
                  ) : (
                    <Star className="w-10 h-10 fill-white" />
                  )}
                </button>
                
                {/* Active Tooltip */}
                {isCurrent && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-gray-700 px-3 py-1 rounded-xl shadow-md border-2 border-gray-100 font-bold text-sm whitespace-nowrap animate-bounce">
                    Start here!
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-gray-100 transform rotate-45"></div>
                  </div>
                )}
              </div>
              
              <span className="mt-2 font-bold text-gray-400 text-sm">
                {lesson.title}
              </span>
            </div>
          );
        })}

        <div className="h-12" />
        <div className="text-center text-gray-400 font-bold">
            <Gift className="w-24 h-24 mx-auto text-gray-200 mb-4" />
            More lessons coming soon!
        </div>
      </div>
    </div>
  );
};

export default HomeView;
