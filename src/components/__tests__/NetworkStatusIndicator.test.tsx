/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import { useNetworkStatus } from '../../utils/performance';

vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

describe('NetworkStatusIndicator', () => {
  it('should not render anything when online', () => {
    (useNetworkStatus as any).mockReturnValue({ online: true });

    const { container } = render(<NetworkStatusIndicator />);
    expect(container.firstChild).toBeNull();
  });

  it('should render the offline warning banner when offline', () => {
    (useNetworkStatus as any).mockReturnValue({ online: false });

    render(<NetworkStatusIndicator />);

    expect(screen.getByText('İnternet bağlantısı yok. Çevrimdışı moddasınız.')).toBeInTheDocument();
  });
});
