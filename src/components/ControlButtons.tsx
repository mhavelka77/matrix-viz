import React from 'react';
import type { ViewportOptions } from '../types';

interface ControlButtonsProps {
  onAnimate: () => void;
  onReset: () => void;
  options: ViewportOptions;
  onOptionsChange: (options: ViewportOptions) => void;
  isAnimating: boolean;
}

export const ControlButtons: React.FC<ControlButtonsProps> = ({
  onAnimate,
  onReset,
  options,
  onOptionsChange,
  isAnimating
}) => {
  const handleOptionToggle = (key: keyof ViewportOptions) => {
    onOptionsChange({
      ...options,
      [key]: !options[key]
    });
  };
  
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Controls</h3>
      
      <div className="space-y-3">
        {/* Animation controls */}
        <div className="flex space-x-2">
          <button
            onClick={onAnimate}
            disabled={isAnimating}
            className={`px-4 py-2 rounded-md font-medium ${
              isAnimating 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500'
            }`}
          >
            {isAnimating ? 'Animating...' : 'Animate I → A'}
          </button>
          
          <button
            onClick={onReset}
            className="px-4 py-2 bg-gray-600 text-white rounded-md font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Reset to I
          </button>
        </div>
        
        {/* Display options */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Display Options</h4>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={options.showOriginal}
              onChange={() => handleOptionToggle('showOriginal')}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm">Show original shapes</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={options.showCube}
              onChange={() => handleOptionToggle('showCube')}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm">Show cube/parallelepiped</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={options.showSphere}
              onChange={() => handleOptionToggle('showSphere')}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm">Show sphere/ellipsoid</span>
          </label>
        </div>
      </div>
    </div>
  );
};