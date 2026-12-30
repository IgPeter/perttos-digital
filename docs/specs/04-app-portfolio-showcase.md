## 5. Multi-Screen & Responsive Gallery (`/work/[slug]`)
* **Portfolio Inventory:** 7 total projects (5 Web Apps, 2 Mobile Apps). Several Web Apps include dedicated mobile-resolution screenshots stored under `/images/work/<project>/mobile/`.
* **Schema Evolution (`src/types/content.ts` & `src/lib/content.ts`):**
  * `platform`: `"web" | "mobile"`
  * `coverImage`: string (main hero image, e.g., `/images/work/bsdc/bsdc_1.png`)
  * `gallery?: string[]` (primary screenshots for the project)
  * `mobileGallery?: string[]` (optional mobile-resolution screenshots for responsive `platform: "web"` apps)
  * `liveUrl?: string` (external live site URL for web apps)
* **Interactive View Switcher (`src/components/features/ProjectGallery.tsx`):**
  * For `platform: "web"` projects that include a `mobileGallery`, display a clean toggle switch: **`Desktop Views`** (rendered in a browser window frame) vs. **`Mobile Responsive Views`** (rendered in a sleek mobile phone frame).
  * For `platform: "mobile"` projects, render `gallery` directly inside the mobile phone frame.
  * Show a subtle badge on `/work` cards (e.g., `"Desktop + Mobile Views"`) when `mobileGallery` is present.
