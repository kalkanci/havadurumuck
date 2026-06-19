/** @vitest-environment jsdom */
import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import * as performanceUtils from '../../utils/performance';

describe('NetworkStatusIndicator Component', () => {
  let mockUseNetworkStatus: any;

  beforeEach(() => {
    mockUseNetworkStatus = vi.spyOn(performanceUtils, 'useNetworkStatus');
  });

  afterEach(() => {
    mockUseNetworkStatus.mockRestore();
  });

  it('renders nothing when online', () => {
    mockUseNetworkStatus.mockReturnValue({ online: true });

    const { container } = render(<NetworkStatusIndicator />);
    expect(container.firstChild).toBeNull();
  });

  it('renders offline message when offline', () => {
    mockUseNetworkStatus.mockReturnValue({ online: false });

    render(<NetworkStatusIndicator />);
    expect(screen.getByText('İnternet Bağlantısı Yok')).toBeInTheDocument();
  });
});
