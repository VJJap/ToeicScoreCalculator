# Testing Strategy

## 1. Objective
Ensure the TOEIC Score Calculator provides a consistent, pixel-perfect, and fully functional experience across all target devices and web browsers.

## 2. Scope
- **Functional Testing**: Input validation, calculation logic, and state updates.
- **Visual Testing**: CSS styling, typography, Tailwind gradients, and Framer Motion animations.
- **Responsive Testing**: Fluid layouts, flexbox/grid behavior, and breakpoints (`sm`, `md`, `lg`).
- **Cross-Browser Compatibility**: Browser-specific feature support (e.g., `backdrop-filter` for glassmorphism, flexbox rendering).

## 3. Approach
- **Phase 1: Local Emulation (Development)**. Emulate mobile devices locally using Chrome DevTools and Safari Responsive Design mode to quickly catch layout shifts.
- **Phase 2: Real Device Testing (Staging)**. Deploy the codebase to a staging environment (e.g., Vercel Preview) and test on physical devices (iOS and Android) to guarantee touch target accuracy and smooth animations.
- **Phase 3: Cloud Testing (Optional)**. If physical devices for older OS patterns are unavailable, utilize BrowserStack to verify Edge cases on older browsers (e.g., Safari 14).
