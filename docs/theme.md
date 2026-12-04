# Study Mate – Color Schema

## 1. Selected Theme

**Theme name:** Linear  
**Theme source:** [Shadcnblocks – Linear Theme](https://www.shadcnblocks.com/theme/linear)

The Linear theme was selected as the proposed color theme for Study Mate because it has a clean and simple design suitable for a student productivity application. It uses neutral backgrounds with violet accents, making the interface look organized and easy to use.

The theme supports both light and dark modes.

## 2. Typography

The selected font is **Inter**.

- Sans-serif: Inter
- Display font: Inter
- Text font: Inter
- Monospace: JetBrains Mono

Inter will be used for headings, paragraphs, navigation, buttons, and other interface elements. JetBrains Mono can be used for code or technical text.

## 3. Colors

The light theme uses a near-white background, dark text, and violet accents. The dark theme uses dark backgrounds with light text and keeps the violet accents. The `.dark` class holds the dark variables.

| Variable                   | Light     | Dark      | Purpose                            |
| -------------------------- | --------- | --------- | ---------------------------------- |
| `--background`             | `#fbfbfb` | `#101011` | Main page background               |
| `--foreground`             | `#1b1b1b` | `#e3e4e6` | Main text color                    |
| `--card`                   | `#ffffff` | `#17181a` | Cards and content sections         |
| `--card-foreground`        | `#1b1b1b` | `#e3e4e6` | Text on cards                      |
| `--primary`                | `#6e78d5` | `#e6e6e6` | Main buttons and important actions |
| `--primary-foreground`     | `#101011` | `#101011` | Text on primary                    |
| `--secondary`              | `#1b1b1b` | `#7987e1` | Secondary interface elements       |
| `--secondary-foreground`   | `#fbfbfb` | `#101011` | Text on secondary                  |
| `--muted`                  | `#ececef` | `#141415` | Subtle backgrounds                 |
| `--muted-foreground`       | `#474950` | `#b4b5b9` | Supporting text                    |
| `--accent`                 | `#d9dcea` | `#303549` | Highlighted elements               |
| `--accent-foreground`      | `#000000` | `#e3e4e6` | Text on accent                     |
| `--border`                 | `#d9dae0` | `#34363b` | Borders and separators             |
| `--input`                  | `#d9dae0` | `#34363b` | Form input borders                 |
| `--ring`                   | `#6f6d6d` | `#7987e1` | Focus indicators                   |
| `--destructive`            | `#9a6410` | `#e0ae55` | Error or destructive actions       |
| `--destructive-foreground` | `#ffffff` | `#101011` | Text on destructive                |

## 4. Accessibility

- `--primary` is used for fills, not for small text in light mode.

## 5. Scope

All app pages and shared components use the theme variables. The landing page (`src/app/page.tsx`) is promotional and may use additional colors.

## 6. Design Guidelines

- Use the primary color for important buttons and actions.
- Use neutral backgrounds to keep the interface clean.
- Use cards to organize assignments, courses, and study information.
- Keep text readable in both light and dark modes.
- Use borders to separate sections without making the interface crowded.
- Maintain consistent colors across all pages.

## 7. Theme Reference

The color values and design structure are based on the Linear theme from Shadcnblocks.

**Reference:** https://www.shadcnblocks.com/theme/linear

**Note:** The CSS variables are implemented in `src/app/globals.css`.
