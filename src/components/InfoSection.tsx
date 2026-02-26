import React, { useState } from 'react';

export const InfoSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="text-lg font-semibold text-blue-900">What to Look For</h3>
        <span className="text-blue-600 text-xl">
          {isExpanded ? '−' : '+'}
        </span>
      </button>
      
      {isExpanded && (
        <div className="mt-4 space-y-4 text-sm text-blue-800">
          <div>
            <h4 className="font-semibold mb-2">Key Mathematical Identity:</h4>
            <p className="bg-white p-3 rounded border border-blue-200 font-mono text-center">
              A · adj(A) = det(A) · I
            </p>
            <p className="mt-2">
              The right viewport shows <strong>adj(A) ∘ A</strong> — what happens when we first apply A, then apply adj(A).
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">Observations by Matrix Rank:</h4>
            <ul className="space-y-2 ml-4">
              <li>
                <strong>Full rank (det ≠ 0):</strong> Right viewport shows uniform scaling by det(A). 
                The adjugate "undoes" A's transformation except for overall scaling.
              </li>
              <li>
                <strong>Rank 2:</strong> A collapses 3D to a plane. Right viewport collapses to a line 
                (adj(A) has rank 1).
              </li>
              <li>
                <strong>Rank 1:</strong> A collapses to a line. adj(A) = 0, so everything maps to origin.
              </li>
              <li>
                <strong>Near-singular:</strong> Watch how adj(A) almost recovers the original shape 
                but with scaling artifacts.
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">Interactive Tips:</h4>
            <ul className="space-y-1 ml-4">
              <li>• Use presets to see different matrix behaviors</li>
              <li>• Try animating from identity to see smooth transitions</li>
              <li>• Toggle shapes on/off to focus on specific transformations</li>
              <li>• Watch the colored arrows (basis vectors) to understand orientation changes</li>
              <li>• Ghost overlays help compare original vs transformed shapes</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};