import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('הוספת משימה חדשה לרשימה', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/הוסף משימה חדשה/i);
    const button = screen.getByText(/הוסף/i);

    fireEvent.change(input, { target: { value: 'משימה לבדיקה' } });
    fireEvent.click(button);

    expect(screen.getByText('משימה לבדיקה')).toBeInTheDocument();
});

test('מחיקת משימה מהרשימה', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/הוסף משימה חדשה/i);
    const button = screen.getByText(/הוסף/i);

    fireEvent.change(input, { target: { value: 'משימה למחיקה' } });
    fireEvent.click(button);

    const deleteButton = screen.getByText(/מחק/i);
    fireEvent.click(deleteButton);

    expect(screen.queryByText('משימה למחיקה')).not.toBeInTheDocument();
});