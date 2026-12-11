// Эталонный набор тестов (Vitest + Testing Library).
// Запуск: npm test
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App.jsx';

describe('Генератор градиентов', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('должен отображать заголовок страницы', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { name: /генератор градиентов/i });
    expect(heading).toBeInTheDocument();
  });

  it('должен содержать кнопку для генерации', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /новый градиент/i });
    expect(button).toBeInTheDocument();
  });

  it('должен реагировать на клик по кнопке', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /новый градиент/i });
    fireEvent.click(button);
    expect(button).toBeEnabled();
  });
});