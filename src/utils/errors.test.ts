import { describe, it, expect } from 'vitest';
import { ApiError, NetworkError } from './errors';

describe('Error Classes', () => {
  it('ApiError should correctly initialize', () => {
    const error = new ApiError('Not Found', 404);
    expect(error.message).toBe('Not Found');
    expect(error.status).toBe(404);
    expect(error.name).toBe('ApiError');
    expect(error).toBeInstanceOf(Error);
  });

  it('NetworkError should correctly initialize', () => {
    const error = new NetworkError('Failed to fetch');
    expect(error.message).toBe('Failed to fetch');
    expect(error.name).toBe('NetworkError');
    expect(error).toBeInstanceOf(Error);
  });
});
