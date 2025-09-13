import React from 'react';
import { Truck, CheckCircle } from 'lucide-react';

interface TruckAnimationProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const TruckAnimation: React.FC<TruckAnimationProps> = ({ isVisible, onComplete }) => {
  React.useEffect(() => {
    if (isVisible && onComplete) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500 to-orange-500 overflow-hidden">
      {/* Road effect */}
      <div className="absolute bottom-0 w-full h-32 bg-gray-800">
        <div className="absolute top-1/2 w-full h-2 bg-yellow-400 road-lines opacity-60"></div>
        <div className="absolute top-1/2 mt-4 w-full h-1 bg-white road-lines opacity-40"></div>
      </div>
      
      {/* Success message */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-center text-white">
        <CheckCircle className="w-16 h-16 mx-auto mb-4 success-pulse" />
        <h2 className="text-2xl md:text-4xl font-bold mb-2">Login Successful!</h2>
        <p className="text-lg opacity-90">Welcome to TruckWave</p>
      </div>
      
      {/* Animated truck */}
      <div className="absolute bottom-16 animate-truckMove">
        <div className="truck-bounce"> {/**/}
          <Truck className="w-16 h-16 md:w-20 md:h-20 text-white drop-shadow-lg" />
        </div>
      </div>
      
      {/* Background particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default TruckAnimation;
