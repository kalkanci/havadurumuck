/** @vitest-environment jsdom */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import SettingsModal from '../SettingsModal';
import { AppSettings } from '../../types';

describe('SettingsModal', () => {
  const defaultSettings: AppSettings = {
    hapticsEnabled: true,
    temperatureUnit: 'celsius',
    windSpeedUnit: 'kmh'
  };

  it('does not render PWA install button when onInstall is not provided', () => {
    render(
      <SettingsModal
        isOpen={true}
        onClose={vi.fn()}
        settings={defaultSettings}
        onUpdate={vi.fn()}
      />
    );
    expect(screen.queryByText('Uygulamayı Yükle')).not.toBeInTheDocument();
  });

  it('renders PWA install button and fires callback when clicked', async () => {
    const handleInstall = vi.fn();
    render(
      <SettingsModal
        isOpen={true}
        onClose={vi.fn()}
        settings={defaultSettings}
        onUpdate={vi.fn()}
        onInstall={handleInstall}
      />
    );

    const installButtonText = screen.getByText('Uygulamayı Yükle');
    expect(installButtonText).toBeInTheDocument();

    const installButton = installButtonText.closest('button');
    expect(installButton).not.toBeNull();

    if (installButton) {
      fireEvent.click(installButton);
      expect(handleInstall).toHaveBeenCalledTimes(1);
    }
  });
});
