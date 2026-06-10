/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';

// Mock the hook from performance.ts
vi.mock('../../utils/performance', () => ({
  useNetworkStatus: vi.fn(),
}));

import { useNetworkStatus } from '../../utils/performance';

describe('NetworkStatusIndicator', () => {
  it('does not render anything when online', () => {
    (useNetworkStatus as ReturnType<typeof vi.fn>).mockReturnValue({ online: true });

    const { container } = render(<NetworkStatusIndicator />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the offline banner when offline', () => {
    (useNetworkStatus as ReturnType<typeof vi.fn>).mockReturnValue({ online: false });

    render(<NetworkStatusIndicator />);
    expect(screen.getByText(/İnternet bağlantısı koptu/i)).toBeInTheDocument();
  });
});
