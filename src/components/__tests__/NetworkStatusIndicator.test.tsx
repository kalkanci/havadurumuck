/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import NetworkStatusIndicator from '../NetworkStatusIndicator';

// Mock the performance utils hook
vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

import { useNetworkStatus } from '../../utils/performance';

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.clearAllMocks();
  });

  it('renders nothing when online', () => {
    (useNetworkStatus as any).mockReturnValue({ online: true });
    const { container } = render(<NetworkStatusIndicator />);
    expect(container.firstChild).toBeNull();
  });

  it('renders indicator when offline', () => {
    (useNetworkStatus as any).mockReturnValue({ online: false });
    render(<NetworkStatusIndicator />);
    expect(screen.getByText('İnternet bağlantısı yok. Bazı veriler güncel olmayabilir.')).toBeInTheDocument();
  });
});
