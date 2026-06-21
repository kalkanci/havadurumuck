/** @vitest-environment jsdom */
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import { useNetworkStatus } from '../../utils/performance';
import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when online', () => {
    vi.mocked(useNetworkStatus).mockReturnValue({ online: true, effectiveType: '4g' });
    const { container } = render(<NetworkStatusIndicator />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders offline indicator when offline', () => {
    vi.mocked(useNetworkStatus).mockReturnValue({ online: false, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);
    expect(screen.getByText('İnternet Bağlantısı Yok')).toBeInTheDocument();
  });
});
