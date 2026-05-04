import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProjectShowcase from '../components/ProjectShowcase';

describe('ProjectShowcase', () => {
  test('renders initial projects and filters them by search', async () => {
    render(<ProjectShowcase />);

    expect(screen.getByText('Portfolio Redesign')).toBeInTheDocument();
    expect(screen.getByText('Mobile App UI')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search by title or description/i);
    await userEvent.type(searchInput, 'mobile');

    expect(screen.getByText('Mobile App UI')).toBeInTheDocument();
    expect(screen.queryByText('Portfolio Redesign')).not.toBeInTheDocument();
  });

  test('adds a new project dynamically and displays it', async () => {
    render(<ProjectShowcase />);

    const titleInput = screen.getByPlaceholderText('Project title');
    const descriptionInput = screen.getByPlaceholderText('Project description');
    const submitButton = screen.getByRole('button', { name: /add project/i });

    await userEvent.type(titleInput, 'New Showcase Project');
    await userEvent.type(descriptionInput, 'A special project added through the form');

    await userEvent.click(submitButton);

    expect(screen.getByText('New Showcase Project')).toBeInTheDocument();
    expect(screen.getByText('A special project added through the form')).toBeInTheDocument();
  });
});