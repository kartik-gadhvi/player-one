"use client";

import type Lenis from "lenis";

/** Module-level handle so any component can drive smooth scrolling. */
export const lenisRef: { current: Lenis | null } = { current: null };
