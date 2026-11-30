<div align="center">

<img src="/apple-touch-icon.png" alt="500+ Fancy Fonts logo" width="120" height="120">

# 500+ Fancy Fonts

**Free fancy font generator and invisible text copy tool. Free forever.**

Type your name, pick from 500 stylish text styles, and copy them for Instagram, TikTok, WhatsApp, PUBG and Free Fire.

![DEMO](https://img.shields.io/badge/DEMO-LIVE-ff8a00?style=for-the-badge&labelColor=555555)
![LICENSE](https://img.shields.io/badge/LICENSE-MIT-000000?style=for-the-badge&labelColor=555555)
![DEPENDENCIES](https://img.shields.io/badge/DEPENDENCIES-NONE-ff8a00?style=for-the-badge&labelColor=555555)
![STYLES](https://img.shields.io/badge/STYLES-500%2B-000000?style=for-the-badge&labelColor=555555)

[**Live demo**](https://500fancyfonts.pages.dev/) · [Tools](#the-tools) · [How it works](#how-it-works) · [Run locally](#run-locally) · [Deploy](#deploy) · [Contribute](#contributing)

</div>

---

## What is 500+ Fancy Fonts?

A free, static web app with two tools in one site. The first turns your name into 500 stylish Unicode text styles you can copy with one tap. The second gives you invisible characters such as Hangul Filler and Braille Blank for blank names in games, bios and chats.

No install, no sign-up, no server. Everything runs in your browser.

## The tools

### Fancy Font Generator

Page: [`index.html`](index.html) · Live: https://500fancyfonts.pages.dev/

- 500 styles built from 72 base Unicode styles, decorative frames and 23 emoji sets
- Live preview of your name in every style
- One-tap copy with a confirmation toast
- Group buttons and a search box to find styles such as bold, bubble or gothic
- Favourites with a star button
- **Gaming mode** replaces normal spaces with an invisible filler so PUBG, Free Fire and similar games keep the full name
- Classic frame option for games that reject decorative symbols

### Invisible Character Copy and Paste

Page: [`invisible.html`](invisible.html) · Live: https://500fancyfonts.pages.dev/invisible

- Hangul Filler (U+3164), Braille Pattern Blank (U+2800) and 16 more blank or zero width characters
- Blank name builder: pick a character, choose how many times to repeat it, then copy
- Paste checker that shows which hidden characters are inside any text you paste
- Short guide for using blank names in games, bios and chats

## How it works

The fancy styles are not font files. Each style swaps the letters of your text for look-alike Unicode characters, so the style travels with the text when you copy and paste it. For example, the bold letters 𝐙𝐚𝐫𝐚 are normal text characters, not an installed font.

Because of this, the result can be pasted anywhere that accepts text. Nothing is downloaded and no data leaves your device.

## Run locally

This is a static site made of plain HTML, CSS and JavaScript. There is no build step and there are no dependencies.

```bash
git clone https://github.com/azsolutionspro/500-Fancy-fonts.git
cd 500-Fancy-fonts
```

Open `index.html` in your browser, or serve the folder on a local address:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The site is fully static, so it can be hosted for free on Cloudflare Pages, GitHub Pages, Netlify or any static host. Upload the project files as they are.

## Known limitations

- Some styles use symbols that not every device or app has, so a few characters may show as empty boxes. Pick another style or use the Classic frame.
- Many platforms accept only plain letters and numbers in usernames. Use fancy text for display names, bios and captions.
- Game developers change their name filters from time to time, so no invisible character is guaranteed to work. Keep a few alternatives ready.
- Screen readers cannot read most fancy Unicode text. Keep important information, such as contact details, in plain text.

## Responsible use

Please follow the rules of each app and game. Blank or stylised names must not be used to impersonate other people or to avoid moderation.

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch for your change
3. Commit your changes with a clear message
4. Open a pull request describing what you changed and why

Bug reports and new style ideas can be sent through GitHub Issues. When you report a character that does not display, please mention the device, app and style name.

## License

Released under the [MIT License](LICENSE). You are free to use, copy, modify and distribute this project, as long as the copyright notice and license text are kept.

## Credits

Developed by [Azsolutionspro](https://azsolutionspro.pages.dev).

Fonts used on the site: Bricolage Grotesque and JetBrains Mono, plus Noto Sans Math, Noto Sans Symbols and Noto Sans Symbols 2 for symbol coverage, all loaded from Google Fonts.
