import React from 'react';
import type { Matrix3 } from '../types';

interface MatrixDisplayProps {
  matrix: Matrix3;
  title: string;
}

export const MatrixDisplay: React.FC<MatrixDisplayProps> = ({ matrix, title }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="flex items-center">
        {/* Left bracket */}
        <div className="text-3xl font-light mr-2">⎡</div>
        
        {/* Matrix grid */}
        <div className="grid grid-cols-3 gap-2">
          {matrix.map((value, index) => (
            <div
              key={index}
              className="w-16 px-2 py-1 text-center bg-white border border-gray-200 rounded text-sm"
            >
              {Math.abs(value) < 1e-10 ? '0.00' : value.toFixed(3)}
            </div>
          ))}
        </div>
        
        {/* Right bracket */}
        <div className="text-3xl font-light ml-2">⎤</div>
      </div>
    </div>
  );
};