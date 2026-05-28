/** @vitest-environment jsdom */
import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import SettingsModal from '../SettingsModal';
import { AppSettings } from '../../types';

describe('SettingsModal', () => {
    afterEach(() => {
        cleanup();
    });

    const mockSettings: AppSettings = {
        hapticsEnabled: true,
        temperatureUnit: 'celsius',
        windSpeedUnit: 'kmh'
    };

    it('renders PWA install button when onInstall prop is provided', () => {
        const handleInstall = vi.fn();
        render(
            <SettingsModal
                isOpen={true}
                onClose={() => {}}
                settings={mockSettings}
                onUpdate={() => {}}
                onInstall={handleInstall}
            />
        );

        const installButton = screen.getByText('Uygulamayı Yükle');
        expect(installButton).toBeInTheDocument();

        fireEvent.click(installButton);
        expect(handleInstall).toHaveBeenCalled();
    });

    it('does not render PWA install button when onInstall prop is not provided', () => {
        render(
            <SettingsModal
                isOpen={true}
                onClose={() => {}}
                settings={mockSettings}
                onUpdate={() => {}}
            />
        );

        const installButton = screen.queryByText('Uygulamayı Yükle');
        expect(installButton).not.toBeInTheDocument();
    });
});
