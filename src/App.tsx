import { useState, useMemo } from 'react';
import type { Matrix3, ViewportOptions } from './types';
import { identity, adjugate, matMul, getMatrixProperties, rank3 } from './math/matrix';
import { useAnimation } from './hooks/useAnimation';
import { Viewport } from './components/Viewport';
import { MatrixEditor } from './components/MatrixEditor';
import { MatrixDisplay } from './components/MatrixDisplay';
import { PropertiesCard } from './components/PropertiesCard';
import { ControlButtons } from './components/ControlButtons';
import { PresetBar } from './components/PresetBar';
import { InfoSection } from './components/InfoSection';

function App() {
  const [matrix, setMatrix] = useState<Matrix3>(identity());
  const [options, setOptions] = useState<ViewportOptions>({
    showOriginal: false,
    showCube: true,
    showSphere: true,
  });
  
  const { isAnimating, animate } = useAnimation(setMatrix);
  
  // Computed values
  const adjugateMatrix = useMemo(() => adjugate(matrix), [matrix]);
  const composedMatrix = useMemo(() => matMul(adjugateMatrix, matrix), [adjugateMatrix, matrix]);
  const properties = useMemo(() => getMatrixProperties(matrix), [matrix]);
  
  // Check for rank 1 case (adj(A) = 0)
  const isRankOne = rank3(matrix) === 1;
  
  const handleReset = () => {
    setMatrix(identity());
  };
  
  const handleAnimate = () => {
    animate(matrix);
  };
  
  const handlePresetSelect = (presetMatrix: Matrix3) => {
    setMatrix(presetMatrix);
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900">
            3D Matrix & Adjugate Explorer
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            See how A transforms space — and what adj(A) does in response
          </p>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Viewports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Left Viewport - A */}
          <div className="h-96 lg:h-[420px]">
            <Viewport
              matrix={matrix}
              label="A"
              options={options}
            />
          </div>
          
          {/* Right Viewport - adj(A) ∘ A */}
          <div className="h-96 lg:h-[420px]">
            <Viewport
              matrix={composedMatrix}
              label="adj(A) ∘ A"
              options={options}
              overlayMessage={isRankOne ? "adj(A) = 0 — everything maps to the origin" : undefined}
            />
          </div>
        </div>
        
        {/* Controls Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {/* Matrix Editor */}
          <div className="lg:col-span-1">
            <MatrixEditor
              matrix={matrix}
              onChange={setMatrix}
              disabled={isAnimating}
            />
          </div>
          
          {/* Adjugate Display */}
          <div className="lg:col-span-1">
            <MatrixDisplay
              matrix={adjugateMatrix}
              title="adj(A)"
            />
          </div>
          
          {/* Properties */}
          <div className="lg:col-span-1 xl:col-span-1">
            <PropertiesCard properties={properties} />
          </div>
          
          {/* Control Buttons */}
          <div className="lg:col-span-1 xl:col-span-1">
            <ControlButtons
              onAnimate={handleAnimate}
              onReset={handleReset}
              options={options}
              onOptionsChange={setOptions}
              isAnimating={isAnimating}
            />
          </div>
        </div>
        
        {/* Presets */}
        <div className="mb-8">
          <PresetBar onPresetSelect={handlePresetSelect} />
        </div>
        
        {/* Educational Info */}
        <InfoSection />
      </main>
    </div>
  );
}

export default App;