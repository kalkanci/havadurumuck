/** @vitest-environment jsdom */
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SettingsModal from '../SettingsModal';
import { AppSettings } from '../../types';

describe('SettingsModal', () => {
  const mockOnClose = vi.fn();
  const mockOnUpdate = vi.fn();

  const defaultSettings: AppSettings = {
    hapticsEnabled: true,
    temperatureUnit: 'celsius',
    windSpeedUnit: 'kmh',
    themeMode: 'system'
  };

  beforeEach(() => {
    document.body.innerHTML = '';
    vi.clearAllMocks();
  });

  it('renders correctly when open', () => {
    render(<SettingsModal isOpen={true} onClose={mockOnClose} settings={defaultSettings} onUpdate={mockOnUpdate} />);
    expect(screen.getByText('Ayarlar')).toBeDefined();
    expect(screen.getByText('Tema')).toBeDefined();
    expect(screen.getAllByText('Sistem').length).toBeGreaterThan(0);
  });

  it('does not render when closed', () => {
    render(<SettingsModal isOpen={false} onClose={mockOnClose} settings={defaultSettings} onUpdate={mockOnUpdate} />);
    expect(screen.queryByText('Ayarlar')).toBeNull();
  });

  it('toggles theme mode correctly from system to light', () => {
    render(<SettingsModal isOpen={true} onClose={mockOnClose} settings={defaultSettings} onUpdate={mockOnUpdate} />);
    const themeButton = screen.getByText('Tema').closest('button');
    expect(themeButton).toBeDefined();

    if (themeButton) {
        fireEvent.click(themeButton);
        expect(mockOnUpdate).toHaveBeenCalledWith({
            ...defaultSettings,
            themeMode: 'light'
        });
    }
  });

  it('toggles theme mode correctly from light to dark', () => {
    render(<SettingsModal isOpen={true} onClose={mockOnClose} settings={{...defaultSettings, themeMode: 'light'}} onUpdate={mockOnUpdate} />);
    const themeButton = screen.getByText('Tema').closest('button');

    if (themeButton) {
        fireEvent.click(themeButton);
        expect(mockOnUpdate).toHaveBeenCalledWith({
            ...defaultSettings,
            themeMode: 'dark'
        });
    }
  });

  it('toggles theme mode correctly from dark to system', () => {
    render(<SettingsModal isOpen={true} onClose={mockOnClose} settings={{...defaultSettings, themeMode: 'dark'}} onUpdate={mockOnUpdate} />);
    const themeButton = screen.getByText('Tema').closest('button');

    if (themeButton) {
        fireEvent.click(themeButton);
        expect(mockOnUpdate).toHaveBeenCalledWith({
            ...defaultSettings,
            themeMode: 'system'
        });
    }
  });
});
