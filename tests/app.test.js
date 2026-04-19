import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';

describe('Portfolio Pro App', () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
  });

  it('renders the hero section with name and role', () => {
    expect(screen.getByText('Alex Turner')).toBeInTheDocument();
    expect(screen.getByText('Full-Stack Developer & Designer')).toBeInTheDocument();
  });

  it('displays the about section with correct content', () => {
    expect(screen.getByText('About Me')).toBeInTheDocument();
    expect(screen.getByText(/I'm a passionate full-stack developer/i)).toBeInTheDocument();
  });

  it('renders three project cards with correct titles and descriptions', () => {
    expect(screen.getByText('TaskFlow')).toBeInTheDocument();
    expect(screen.getByText('A minimalist task management app built with React and Supabase.')).toBeInTheDocument();
    
    expect(screen.getByText('BudgetWise')).toBeInTheDocument();
    expect(screen.getByText('Personal finance dashboard with real-time analytics and export tools.')).toBeInTheDocument();
    
    expect(screen.getByText('NoteCraft')).toBeInTheDocument();
    expect(screen.getByText('Markdown-powered note-taking app with cloud sync and tagging.')).toBeInTheDocument();
  });

  it('shows form validation errors when submitting empty contact form', async () => {
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitButton);

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(await screen.findByText('Email is invalid')).toBeInTheDocument();
    expect(await screen.findByText('Message is required')).toBeInTheDocument();
  });

  it('displays success message after valid form submission', () => {
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Hello!' } });

    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitButton);

    expect(screen.getByText('Message sent successfully!')).toBeInTheDocument();
  });
});