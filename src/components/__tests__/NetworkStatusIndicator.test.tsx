/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import { useNetworkStatus } from '../../utils/performance';

// Mock the hook
vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('renders nothing when online with good connection', () => {
    (useNetworkStatus as any).mockReturnValue({ online: true, effectiveType: '4g' });
    const { container } = render(<NetworkStatusIndicator />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders offline alert when offline', () => {
    (useNetworkStatus as any).mockReturnValue({ online: false, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);

    expect(screen.getByText('İnternet Bağlantısı Yok')).toBeInTheDocument();
    expect(screen.getByText('Uygulama çevrimdışı modda çalışıyor.')).toBeInTheDocument();
  });

  it('renders slow connection alert when online but with 2g connection', () => {
    (useNetworkStatus as any).mockReturnValue({ online: true, effectiveType: '2g' });
    render(<NetworkStatusIndicator />);

    expect(screen.getByText('Yavaş Bağlantı')).toBeInTheDocument();
    expect(screen.getByText('Veriler yüklenirken gecikme yaşanabilir.')).toBeInTheDocument();
  });

  it('renders slow connection alert when online but with slow-2g connection', () => {
    (useNetworkStatus as any).mockReturnValue({ online: true, effectiveType: 'slow-2g' });
    render(<NetworkStatusIndicator />);

    expect(screen.getByText('Yavaş Bağlantı')).toBeInTheDocument();
    expect(screen.getByText('Veriler yüklenirken gecikme yaşanabilir.')).toBeInTheDocument();
  });
});
