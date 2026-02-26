import React from 'react';
import type { Matrix3 } from '../types';

interface MatrixEditorProps {
  matrix: Matrix3;
  onChange: (matrix: Matrix3) => void;
  disabled?: boolean;
}

export const MatrixEditor: React.FC<MatrixEditorProps> = ({ matrix, onChange, disabled = false }) => {
  const handleChange = (index: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newMatrix = [...matrix];
    newMatrix[index] = numValue;
    onChange(newMatrix);
  };
  
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Matrix A</h3>
      <div className="flex items-center">
        {/* Left bracket */}
        <div className="text-3xl font-light mr-2">⎡</div>
        
        {/* Matrix grid */}
        <div className="grid grid-cols-3 gap-2">
          {matrix.map((value, index) => (
            <input
              key={index}
              type="number"
              step="0.1"
              value={value.toFixed(2)}
              onChange={(e) => handleChange(index, e.target.value)}
              disabled={disabled}
              className={`matrix-input ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
            />
          ))}
        </div>
        
        {/* Right bracket */}
        <div className="text-3xl font-light ml-2">⎤</div>
      </div>
    </div>
  );
};