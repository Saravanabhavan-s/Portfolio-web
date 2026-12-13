'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type Lenis from 'lenis';

/*
 * Smooth-wheel scrolling (Lenis) is switched OFF: it hijacks the mouse wheel and
 * felt jerky on Windows mouse wheels, especially when scrolling up. The browser's
 * native scrolling is used instead. Nav/CTA links still glide via
 * scrollIntoView({ behavior: 'smooth' }).
 *
 * The provider and useLenis() are kept so existing callers keep working
 * (they all handle a null instance).
 */

const LenisContext = createContext<Lenis | null>(null);

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  return <LenisContext.Provider value={null}>{children}</LenisContext.Provider>;
}
