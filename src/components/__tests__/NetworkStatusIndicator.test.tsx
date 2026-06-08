/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import * as performanceUtils from '../../utils/performance';
import '@testing-library/jest-dom/vitest';

vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn()
}));

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when online is true', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: true, effectiveType: '4g' });
    const { container } = render(<NetworkStatusIndicator />);
    expect(container.firstChild).toBeNull();
  });

  it('renders the offline banner when online is false', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: false, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);
    expect(screen.getByText('İnternet bağlantısı yok. Çevrimdışı modda çalışıyorsunuz.')).toBeInTheDocument();
  });
});
