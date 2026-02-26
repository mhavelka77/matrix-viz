import React from 'react';
import type { MatrixProperties } from '../types';

interface PropertiesCardProps {
  properties: MatrixProperties;
}

export const PropertiesCard: React.FC<PropertiesCardProps> = ({ properties }) => {
  const { determinant, rank, adjugateRank, description } = properties;
  
  const getDeterminantColor = (det: number) => {
    if (Math.abs(det) < 1e-10) return 'text-red-600';
    return 'text-green-600';
  };
  
  const formatDeterminant = (det: number) => {
    if (Math.abs(det) < 1e-10) return '0.00';
    if (Math.abs(det) > 1000) return det.toExponential(2);
    return det.toFixed(3);
  };
  
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Properties</h3>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">det(A):</span>
          <span className={`property-badge ${getDeterminantColor(determinant)} bg-gray-100`}>
            {formatDeterminant(determinant)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">rank(A):</span>
          <span className="property-badge bg-blue-100 text-blue-800">
            {rank}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">rank(adj(A)):</span>
          <span className="property-badge bg-purple-100 text-purple-800">
            {adjugateRank}
          </span>
        </div>
        
        <div className="pt-2 border-t border-gray-200">
          <p className="text-sm text-gray-600 italic">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};