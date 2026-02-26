import type { Matrix3, Vector3 } from '../types';

const EPSILON = 1e-9;

// Identity matrix
export const identity = (): Matrix3 => [
  1, 0, 0,
  0, 1, 0,
  0, 0, 1
];

// Calculate determinant of 3x3 matrix
export const det3 = (m: Matrix3): number => {
  const [a, b, c, d, e, f, g, h, i] = m;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
};

// Calculate cofactor of element at position (row, col)
export const cofactor = (m: Matrix3, row: number, col: number): number => {
  const [a, b, c, d, e, f, g, h, i] = m;
  const elements = [[a, b, c], [d, e, f], [g, h, i]];
  
  // Create 2x2 minor by removing row and col
  const minor: number[][] = [];
  for (let r = 0; r < 3; r++) {
    if (r === row) continue;
    const minorRow: number[] = [];
    for (let c = 0; c < 3; c++) {
      if (c === col) continue;
      minorRow.push(elements[r][c]);
    }
    minor.push(minorRow);
  }
  
  // Calculate 2x2 determinant
  const det2 = minor[0][0] * minor[1][1] - minor[0][1] * minor[1][0];
  
  // Apply checkerboard pattern of signs
  return ((row + col) % 2 === 0 ? 1 : -1) * det2;
};

// Calculate adjugate matrix (transpose of cofactor matrix)
export const adjugate = (m: Matrix3): Matrix3 => {
  const adj: Matrix3 = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      // Note: transpose - cofactor(row, col) goes to position (col, row)
      adj[col * 3 + row] = cofactor(m, row, col);
    }
  }
  
  return adj;
};

// Calculate rank of 3x3 matrix using Gaussian elimination
export const rank3 = (m: Matrix3): number => {
  const [a, b, c, d, e, f, g, h, i] = [...m]; // copy to avoid mutation
  const matrix = [[a, b, c], [d, e, f], [g, h, i]];
  
  let rank = 0;
  const rows = 3;
  const cols = 3;
  
  for (let col = 0, row = 0; col < cols && row < rows; col++) {
    // Find pivot
    let pivot = row;
    for (let i = row + 1; i < rows; i++) {
      if (Math.abs(matrix[i][col]) > Math.abs(matrix[pivot][col])) {
        pivot = i;
      }
    }
    
    // Check if column is effectively zero
    if (Math.abs(matrix[pivot][col]) < EPSILON) {
      continue;
    }
    
    // Swap rows if needed
    if (pivot !== row) {
      [matrix[row], matrix[pivot]] = [matrix[pivot], matrix[row]];
    }
    
    rank++;
    
    // Eliminate below pivot
    for (let i = row + 1; i < rows; i++) {
      const factor = matrix[i][col] / matrix[row][col];
      for (let j = col; j < cols; j++) {
        matrix[i][j] -= factor * matrix[row][j];
      }
    }
    
    row++;
  }
  
  return rank;
};

// Transform a 3D vector by a matrix
export const transformVec = (m: Matrix3, v: Vector3): Vector3 => {
  const [x, y, z] = v;
  const [a, b, c, d, e, f, g, h, i] = m;
  
  return [
    a * x + b * y + c * z,
    d * x + e * y + f * z,
    g * x + h * y + i * z
  ];
};

// Multiply two 3x3 matrices: result = a * b
export const matMul = (a: Matrix3, b: Matrix3): Matrix3 => {
  const result: Matrix3 = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      result[row * 3 + col] = 
        a[row * 3 + 0] * b[0 * 3 + col] +
        a[row * 3 + 1] * b[1 * 3 + col] +
        a[row * 3 + 2] * b[2 * 3 + col];
    }
  }
  
  return result;
};

// Linear interpolation between two matrices
export const lerp = (a: Matrix3, b: Matrix3, t: number): Matrix3 => {
  return a.map((val, i) => val + (b[i] - val) * t);
};

// Get matrix properties for display
export const getMatrixProperties = (m: Matrix3): { determinant: number; rank: number; adjugateRank: number; description: string } => {
  const determinant = det3(m);
  const rank = rank3(m);
  const adj = adjugate(m);
  const adjugateRank = rank3(adj);
  
  let description = '';
  
  if (rank === 3) {
    if (Math.abs(determinant) > 1000) {
      description = 'Full rank, large scaling';
    } else if (Math.abs(determinant) < 0.001) {
      description = 'Full rank, near-singular';
    } else {
      description = 'Full rank, invertible';
    }
  } else if (rank === 2) {
    description = 'Rank 2, collapses to plane';
  } else if (rank === 1) {
    description = 'Rank 1, collapses to line';
  } else {
    description = 'Rank 0, maps to origin';
  }
  
  return { determinant, rank, adjugateRank, description };
};