import React from 'react';
import Button from '../components/Button';
import { ViewState } from '../types';
import { Globe2 } from 'lucide-react';

interface LoginViewProps {
  onChangeView: (view: ViewState) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onChangeView }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white p-6 justify-center items-center text-center">
      <div className="flex-1 flex flex-col justify-center items-center w-full">
        <div className="mb-10 relative">
          <div className="absolute inset-0 bg-lingo-green/20 rounded-full blur-3xl scale-150 animate-pulse" />
          <Globe2 className="w-40 h-40 text-lingo-green relative z-10 animate-bounce" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-3xl font-extrabold text-gray-700 mb-4">
          Learn a language for free. Forever.
        </h1>
      </div>

      <div className="w-full space-y-4 mb-8">
        <Button 
          fullWidth 
          size="lg" 
          onClick={() => onChangeView(ViewState.HOME)}
        >
          Get Started
        </Button>
        <Button 
          fullWidth 
          variant="outline" 
          size="lg"
          onClick={() => onChangeView(ViewState.HOME)}
        >
          I already have an account
        </Button>
      </div>
    </div>
  );
};

export default LoginView;
