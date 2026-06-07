/**
 * @vitest-environment jsdom
 */
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useNetworkStatus } from '../performance';

describe('useNetworkStatus', () => {
  beforeEach(() => {
    // Reset network state before each test
    Object.defineProperty(navigator, 'onLine', {
      value: true,
      writable: true
    });
  });

  it('should initialize with navigator.onLine value', () => {
    Object.defineProperty(navigator, 'onLine', { value: true, writable: true });
    const { result } = renderHook(() => useNetworkStatus());
    expect(result.current.online).toBe(true);
  });

  it('should initialize with offline state if navigator.onLine is false', () => {
    Object.defineProperty(navigator, 'onLine', { value: false, writable: true });
    const { result } = renderHook(() => useNetworkStatus());
    expect(result.current.online).toBe(false);
  });

  it('should update state to offline when offline event is dispatched', () => {
    const { result } = renderHook(() => useNetworkStatus());

    expect(result.current.online).toBe(true);

    act(() => {
      window.dispatchEvent(new Event('offline'));
    });

    expect(result.current.online).toBe(false);
  });

  it('should update state to online when online event is dispatched', () => {
    Object.defineProperty(navigator, 'onLine', { value: false, writable: true });
    const { result } = renderHook(() => useNetworkStatus());

    expect(result.current.online).toBe(false);

    act(() => {
      window.dispatchEvent(new Event('online'));
    });

    expect(result.current.online).toBe(true);
  });
});
