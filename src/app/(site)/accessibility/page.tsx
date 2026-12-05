import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Keyboard access, contrast, and the dark or light theme on Late Desk.",
};

export default function AccessibilityPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Accessibility</p>
      <h1>The row should be readable either way.</h1>
      <p>The light theme uses charcoal text on warm paper. The dark theme uses warm paper text on charcoal. Amber marks a late day in both. The toggle is a button labelled Dark or Light, with aria-pressed when charcoal is on.</p>
      <p>A skip link is the first focusable control. Forms have visible labels. The week row is an ordered list, so a screen reader walks Monday to Friday in order. The score meter includes an accessible name with the number out of 10.</p>
      <p>Focus is an amber outline. The layout wraps on a narrow screen instead of hiding the navigation behind a script. Print styles drop the bars so a week can be printed as the row, the average, and the filed sentence.</p>
      <p>If something on this install blocks you, use the contact form. Say which page and what you were trying to do.</p>
    </article>
  );
}
