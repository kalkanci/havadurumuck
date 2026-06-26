/** @vitest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NetworkStatusIndicator from '../NetworkStatusIndicator';
import * as performanceUtils from '../../utils/performance';

describe('NetworkStatusIndicator', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders nothing when online', () => {
    vi.spyOn(performanceUtils, 'useNetworkStatus').mockReturnValue({ online: true, effectiveType: '4g' });
    const { container } = render(<NetworkStatusIndicator />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the offline alert when offline', () => {
    vi.spyOn(performanceUtils, 'useNetworkStatus').mockReturnValue({ online: false, effectiveType: '4g' });
    render(<NetworkStatusIndicator />);
    expect(screen.getByText('İnternet bağlantınız yok')).toBeInTheDocument();
  });
});
