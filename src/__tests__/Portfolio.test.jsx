import { render, screen } from '@testing-library/react';
import Portfolio from '../components/Portfolio';

const mockProjects = [
  { title: 'Project 1', description: 'Desc 1', image: 'img1.jpg' },
  { title: 'Project 2', description: 'Desc 2', image: 'img2.jpg' },
];

describe('Portfolio', () => {
  test('renders portfolio with projects', () => {
    render(<Portfolio projects={mockProjects} />);
    expect(screen.getByText('Project List')).toBeInTheDocument();
    expect(screen.getByText('Project 1')).toBeInTheDocument();
    expect(screen.getByText('Project 2')).toBeInTheDocument();
  });
});