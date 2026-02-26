import React from 'react';
import { presets } from '../math/presets';
import type { Matrix3 } from '../types';

interface PresetBarProps {
  onPresetSelect: (matrix: Matrix3) => void;
}

export const PresetBar: React.FC<PresetBarProps> = ({ onPresetSelect }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Presets</h3>
      
      <div className="flex flex-wrap gap-2">
        {presets.map((preset, index) => (
          <button
            key={index}
            onClick={() => onPresetSelect(preset.matrix)}
            className="preset-button"
            title={preset.description}
          >
            {preset.name}
          </button>
        ))}
      </div>
    </div>
  );
};