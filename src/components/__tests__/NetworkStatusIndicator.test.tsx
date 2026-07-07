/** @vitest-environment jsdom */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, act } from '@testing-library/react';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import * as performanceUtils from '../../utils/performance';

// Mock useNetworkStatus
vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.clearAllMocks();
  });

  it('renders nothing when online and not previously offline', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: true, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);
    expect(document.body.innerHTML).toBe('<div></div>');
  });

  it('renders offline message when offline', () => {
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: false, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);
    expect(document.body.textContent).toContain('İnternet bağlantısı yok');
  });

  it('renders restored message when transitioning from offline to online', () => {
    // Start offline
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: false, effectiveType: '4g' });
    const { rerender } = render(<NetworkStatusIndicator />);
    expect(document.body.textContent).toContain('İnternet bağlantısı yok');

    // Go online
    vi.mocked(performanceUtils.useNetworkStatus).mockReturnValue({ online: true, effectiveType: '4g' });
    rerender(<NetworkStatusIndicator />);
    expect(document.body.textContent).toContain('Bağlantı tekrar sağlandı');
  });
});
