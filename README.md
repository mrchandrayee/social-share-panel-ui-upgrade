# Social Share Panel UI Upgrade

Runnable HTML, CSS and vanilla JavaScript recreation of the supplied 11.77-second video.

## Visible content recreated
- Heading: SOCIAL SHARE PANEL UI UPGRADE
- Subtitle: HTML | CSS | JS
- Basic Share Panel UI with WhatsApp, Facebook, Instagram, X (Twitter), Copy Link and More.
- Premium Share Panel UI with share icon, “Share this content” title, search input, social platform buttons and labels.
- Video end-state search example: typing `Face` filters the Premium list to Facebook.
- Footer: FOLLOW FOR MORE UI INSPIRATION.

## Working interactions
- Search filters the Premium platform list as you type.
- Clear button resets the search.
- Copy Link copies the current page URL.
- WhatsApp, Facebook, X, Telegram, LinkedIn and Email open their respective share destinations.
- Instagram uses the Web Share API when available; otherwise it copies the page link.
- More toggles additional Telegram, LinkedIn and Email options.
- X buttons close/restore each panel as a UI demo.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000

## Notes / limitations
The video shows the UI and small source-code panes, but the source text is not sufficiently legible to reproduce the original files line for line. This is a functional reconstruction based on the visible design and readable labels, not a byte-for-byte extraction. Actual share destinations depend on the browser and platform login state. Instagram does not provide a standard web URL-sharing endpoint, so this demo uses the native Web Share API where available or copies the link.
