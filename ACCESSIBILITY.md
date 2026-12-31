# Accessibility

The public site's design target is [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) across English and Dutch pages. The [Dutch translation](https://www.w3.org/Translations/WCAG22-nl/) is available for reviewers. This is a target. A full conformance audit has not been recorded here.

## Using the website

- Press Tab at the top of a page to find the skip link. Activate it to move to the main content.
- Tab through the map links or open **Platform** and select **Products** for a text catalogue. The catalogue also includes products outside the map.
- On narrow screens, open the navigation menu with Enter or Space. Escape closes it and returns focus to the menu control.
- Use the animation control to pause or resume background motion. The particle effect checks the system reduced-motion preference when the page loads.
- Use **NL** or **EN** to switch languages. Direct links under `/nl/` and `/en/` select the page language.

JavaScript supplies the shared controls, translations and product details. If a control is missing, include that detail in your report.

## Reviewing a change

Start with the [local preview](README.md#run-locally). Test the home page, catalogue, a product detail and the changed page in both languages.

| Check | Expected result |
| --- | --- |
| Keyboard only | Focus stays visible, follows a logical order and never gets trapped. The skip link reaches main content. |
| Screen reader | Check the announced language, title, heading structure, landmarks and link names. Listen for changes to menu and animation states. |
| Resize and zoom | Check 200% zoom and a 320 CSS pixel viewport, equivalent to 400% on a 1280 pixel viewport. Look for clipped text, overlapping controls and unreachable links. |
| Contrast and forced colors | Verify text, focus indicators and control boundaries. Make sure meaning survives without color or the background artwork. |
| Reduced motion | Enable the system preference before reloading. Check the particle effect and test pause and resume with the preference off. |
| Language switch | Switch from a nested product URL. Confirm the same product remains open and labels and metadata follow the selected language. |

Record the browser, operating system, assistive technology and checks completed. Automated scans complement manual testing.

## Report a barrier

[Open an accessibility issue](https://github.com/Endeavoury/Ontarchon-public/issues/new?template=accessibility.md). Include the page URL, language, task and where you got stuck. Share device or assistive technology details only if useful. Omit personal information.
