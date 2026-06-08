/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SplashScreen from '../SplashScreen';
import '@testing-library/jest-dom/vitest';

describe('SplashScreen', () => {
  it('renders the app title and waiting text', () => {
    render(<SplashScreen />);
    expect(screen.getByText('Atmosfer AI')).toBeInTheDocument();
    expect(screen.getByText('Konum Bekleniyor...')).toBeInTheDocument();
  });
});
