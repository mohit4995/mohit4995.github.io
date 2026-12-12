MOHIT SOLANKI PORTFOLIO — COMPLETE EDITION

Files Included:
- index.html
- style.css
- script.js
- assets/images/profile.jpg
- README.txt

What's Included:
- Dark & Light Theme Switcher:
  - Toggle button in the header (Sun/Moon icon) with saved preference in localStorage
  - Supports CLI commands `theme light` and `theme dark`
- Main Semester Results (#results):
  - Semesters I–IV official RGPV results (SGPA, Credits Earned 87/90, Peak 5.67, Weighted Avg 5.21)
  - Semester V marked as "Currently Pursuing / IN PROGRESS"
  - Interactive SGPA Progression Chart synced with Semester Result Cards
- Profile Photo:
  - Included at `assets/images/profile.jpg`. Replace with a higher-resolution photo anytime if desired.
- Interactive CLI Terminal (Ctrl+K) & Project Detail Modals

How to Run in VS Code:
1. Open the `mohit-portfolio` folder in VS Code (`File > Open Folder...`).
2. Install/use the "Live Server" extension and click "Go Live" on `index.html` (or double-click `index.html` in File Explorer).
3. To update Semester V once results are announced, edit the `id: 5` entry in `SEMESTER_RESULTS` inside `script.js` (`ongoing: false`, fill `sgpa`, `totalCredits`, `earnedCredits`, and `result`).
4. To publish on GitHub Pages, upload all files including the `assets` folder.

UI Upgrade Notes:
- Dedicated `Syne` display typography for Mohit Solanki's name and `MOHIT.` brand wordmark, paired with `Plus Jakarta Sans` UI copy and `JetBrains Mono` technical metrics.
- Glassmorphic surfaces, subtle pointer-tracking card highlights, and cyber-editorial corner framing around the original untouched `assets/images/profile.jpg`.
