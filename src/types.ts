// Matrix is represented as a 9-element array in row-major order
export type Matrix3 = number[];

// Vector3 for 3D transformations
export type Vector3 = [number, number, number];

// Animation state
export interface AnimationState {
  isAnimating: boolean;
  progress: number;
  startMatrix: Matrix3;
  targetMatrix: Matrix3;
}

// Viewport display options
export interface ViewportOptions {
  showOriginal: boolean;
  showCube: boolean;
  showSphere: boolean;
}

// Matrix properties for display
export interface MatrixProperties {
  determinant: number;
  rank: number;
  adjugateRank: number;
  description: string;
}