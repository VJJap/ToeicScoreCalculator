# Test Cases

## TC-001: Initial Load & Layout
- **Action**: Open the application URL.
- **Expected Visuals**:
  - The background gradient renders smoothly without harsh color banding.
  - The "ETS STANDARD APPROXIMATION" badge is centered with the sparkle icon intact.
  - The H1 heading and subtext are properly aligned and readable.
  - The Calculator card has a `backdrop-blur` glassmorphism effect and rounded corners.
- **Expected Responsive Behavior**:
  - On Desktop (`md` and above / >768px), inputs are side-by-side (2 columns).
  - On Mobile (below `md` / <768px), inputs stack vertically (1 column).

## TC-002: Form Input & Validation
- **Action 1**: Type letters (e.g., "abc") into Listening and Reading fields.
  - **Expected**: Input is handled gracefully (either rejected entirely or treated as invalid without crashing).
- **Action 2**: Type numbers outside the 0-100 range (e.g., "-5", "150").
  - **Expected**: "คำนวณคะแนน" (Calculate) button should be disabled (greyed out) and unclickable.
- **Action 3**: Leave one field blank and fill the other (e.g. Listening "50", Reading "").
  - **Expected**: "คำนวณคะแนน" button remains disabled.
- **Action 4**: Enter valid numbers (e.g., "80" and "75").
  - **Expected**: "คำนวณคะแนน" button becomes active (blue) with smooth hover/tap state animations.

## TC-003: Calculation Workflow
- **Action**: Enter valid scores (e.g., Listening "85", Reading "90"), and click "คำนวณคะแนน".
- **Expected**:
  - The Result Card animates in beautifully from below (via Framer Motion).
  - Listening approximate score, Reading approximate score, and Total Score are calculated mathematically correct based on ETS approximation.
  - CEFR Level is displayed accurately (e.g., "B2" or "C1") with matching contextual color styling.

## TC-004: Browser-Specific & Mobile Edge Cases
- **Safari Support**: Ensure `backdrop-filter` (glassmorphism) works on Safari (verifying auto-prefixing by Tailwind).
- **iOS Font Zoom**: Ensure input fields do not cause the mobile Safari browser to "zoom in" automatically on focus (requires inputs to have a computed font size of at least `16px`).
- **Keyboard Overlay**: On mobile devices, ensure the virtual keyboard does not obscure the calculation button when typing in the input fields.
