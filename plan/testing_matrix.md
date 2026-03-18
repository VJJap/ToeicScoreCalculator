# Device and Browser Testing Matrix

*This matrix defines the platforms and environments where the application must function flawlessly.*

## 1. Desktop & Laptop
| Operating System | Browser | Minimum Version | Target Resolutions |
| :--- | :--- | :--- | :--- |
| macOS | Safari | 15+ | 1440x900, 1920x1080 |
| macOS / Windows | Google Chrome | Latest - 2 versions | 1366x768, 1920x1080 |
| macOS / Windows | Mozilla Firefox | Latest - 2 versions | 1366x768, 1920x1080 |
| Windows | Microsoft Edge | Latest | 1366x768, 1920x1080 |

## 2. Mobile (Smartphones)
| Device Category | OS | Browser | Viewport Size | Notes |
| :--- | :--- | :--- | :--- | :--- |
| iPhone (Modern) | iOS 16+ | Safari | 390x844, 430x932 | Focus on safe area insets (notches/dynamic islands) |
| iPhone (Small/SE) | iOS 15+ | Safari | 375x667 | Verify layout doesn't break on narrow screens |
| Android (Standard) | Android 12+ | Chrome | 360x800, 412x915 | Test virtual keyboard overlap |
| Android (Foldable) | Android 13+ | Chrome | 280x653 (Folded) | Test extremely narrow width layout |

## 3. Tablets
| Device Category | OS | Browser | Viewport Size | Orientation |
| :--- | :--- | :--- | :--- | :--- |
| iPad | iPadOS 15+ | Safari | 768x1024, 810x1080 | Portrait & Landscape |
| Android Tablet | Android 11+ | Chrome | 800x1280 | Portrait & Landscape |
