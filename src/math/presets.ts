import type { Matrix3 } from '../types';

export interface MatrixPreset {
  name: string;
  matrix: Matrix3;
  description: string;
}

export const presets: MatrixPreset[] = [
  {
    name: 'Identity',
    matrix: [1, 0, 0, 0, 1, 0, 0, 0, 1],
    description: 'No transformation'
  },
  {
    name: 'Rotation Y 45°',
    matrix: [
      Math.cos(Math.PI/4), 0, Math.sin(Math.PI/4),
      0, 1, 0,
      -Math.sin(Math.PI/4), 0, Math.cos(Math.PI/4)
    ],
    description: '45° rotation around Y-axis'
  },
  {
    name: 'Scale (2,1,0.5)',
    matrix: [2, 0, 0, 0, 1, 0, 0, 0, 0.5],
    description: 'Non-uniform scaling'
  },
  {
    name: 'Shear XY',
    matrix: [1, 0.5, 0, 0.3, 1, 0, 0, 0, 1],
    description: 'Shear in XY plane'
  },
  {
    name: 'Rank 2',
    matrix: [1, 0, 1, 0, 1, 1, 1, 1, 2],
    description: 'Collapses 3D to plane'
  },
  {
    name: 'Rank 1',
    matrix: [1, 2, 3, 2, 4, 6, 3, 6, 9],
    description: 'Collapses 3D to line'
  },
  {
    name: 'Reflection XY',
    matrix: [1, 0, 0, 0, 1, 0, 0, 0, -1],
    description: 'Reflect through XY plane'
  },
  {
    name: 'Projection→XY',
    matrix: [1, 0, 0, 0, 1, 0, 0, 0, 0],
    description: 'Project onto XY plane'
  },
  {
    name: 'Near-singular',
    matrix: [1, 0, 1, 0, 1, 1, 1, 1, 2.01],
    description: 'Almost singular matrix'
  }
];