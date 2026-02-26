import { useState, useCallback, useRef } from 'react';
import type { Matrix3 } from '../types';
import { lerp, identity } from '../math/matrix';

const ANIMATION_DURATION = 1200; // 1.2 seconds

export const useAnimation = (onUpdate: (matrix: Matrix3) => void) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef<number | null>(null);
  
  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  
  const animate = useCallback((targetMatrix: Matrix3) => {
    if (isAnimating) return;
    
    const startMatrix = identity();
    const startTime = performance.now();
    setIsAnimating(true);
    
    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / ANIMATION_DURATION, 1);
      const easedProgress = easeInOutCubic(progress);
      
      const currentMatrix = lerp(startMatrix, targetMatrix, easedProgress);
      onUpdate(currentMatrix);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setIsAnimating(false);
        animationRef.current = null;
      }
    };
    
    animationRef.current = requestAnimationFrame(tick);
  }, [isAnimating, onUpdate]);
  
  const stopAnimation = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    setIsAnimating(false);
  }, []);
  
  return { isAnimating, animate, stopAnimation };
};