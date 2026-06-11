/** @vitest-environment jsdom */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import SettingsModal from '../SettingsModal';
import { AppSettings } from '../../types';

describe('SettingsModal', () => {
  const defaultSettings: AppSettings = {
    hapticsEnabled: true,
    temperatureUnit: 'celsius',
    windSpeedUnit: 'kmh',
  };

  const mockOnClose = vi.fn();
  const mockOnUpdate = vi.fn();
  const mockOnInstall = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders PWA install button when onInstall prop is provided', () => {
    render(
      <SettingsModal
        isOpen={true}
        onClose={mockOnClose}
        settings={defaultSettings}
        onUpdate={mockOnUpdate}
        onInstall={mockOnInstall}
      />
    );

    const installButton = screen.getByText('Uygulamayı Yükle');
    expect(installButton).toBeInTheDocument();

    fireEvent.click(installButton);
    expect(mockOnInstall).toHaveBeenCalledTimes(1);
  });

  it('does not render PWA install button when onInstall prop is not provided', () => {
    render(
      <SettingsModal
        isOpen={true}
        onClose={mockOnClose}
        settings={defaultSettings}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.queryByText('Uygulamayı Yükle')).not.toBeInTheDocument();
  });
});
