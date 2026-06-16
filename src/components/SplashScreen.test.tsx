/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SplashScreen from './SplashScreen';
import '@testing-library/jest-dom/vitest';

describe('SplashScreen', () => {
  it('renders the application title and loading message', () => {
    render(<SplashScreen />);

    // Check for title
    expect(screen.getByText('Atmosfer AI')).toBeInTheDocument();

    // Check for loading message
    expect(screen.getByText('Konum Bekleniyor...')).toBeInTheDocument();
  });
});
