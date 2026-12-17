import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProductForm from '../components/ProductForm';

describe('ProductForm', () => {
  it('submits a new product with a numeric price', async () => {
    const onSave = vi.fn().mockResolvedValue({});
    render(<ProductForm onSave={onSave} />);
    fireEvent.change(screen.getByLabelText(/product name/i), { target: { value: 'Kenyan AA' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Bright and fruity' } });
    fireEvent.change(screen.getByLabelText(/origin/i), { target: { value: 'Kenya' } });
    fireEvent.change(screen.getByLabelText(/price/i), { target: { value: '900' } });
    fireEvent.click(screen.getByRole('button', { name: /add product/i }));
    await waitFor(() => expect(onSave).toHaveBeenCalledWith(expect.objectContaining({
      name: 'Kenyan AA', origin: 'Kenya', price: 900
    })));
  });

  it('validates that price is greater than zero', async () => {
    const onSave = vi.fn();
    render(<ProductForm onSave={onSave} />);
    fireEvent.change(screen.getByLabelText(/product name/i), { target: { value: 'Coffee' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'A coffee' } });
    fireEvent.change(screen.getByLabelText(/origin/i), { target: { value: 'Kenya' } });
    fireEvent.change(screen.getByLabelText(/price/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /add product/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/greater than zero/i);
    expect(onSave).not.toHaveBeenCalled();
  });
});
