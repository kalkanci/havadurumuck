/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import NetworkStatusIndicator from './NetworkStatusIndicator';
import '@testing-library/jest-dom/vitest';
import * as performanceUtils from '../utils/performance';

// Mock the module
vi.mock('../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

describe('NetworkStatusIndicator', () => {
  it('returns null and renders nothing when online', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: true, effectiveType: '4g' });

    const { container } = render(<NetworkStatusIndicator />);
    expect(container.firstChild).toBeNull();
  });

  it('renders offline message when offline', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: false, effectiveType: '4g' });

    render(<NetworkStatusIndicator />);

    expect(screen.getByText('İnternet bağlantısı yok. Çevrimdışı moddasınız.')).toBeInTheDocument();
  });
});
