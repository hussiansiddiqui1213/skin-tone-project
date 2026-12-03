# ShadeMatch
*Find the clothing colors that suit your skin tone*

## Overview
ShadeMatch is an app that helps people choose clothing colors that flatter their skin tone. Users start with a male or female mannequin, adjust its skin color to match their own, then try different colors on the clothes. The app also suggests suitable colors based on the chosen skin tone and undertone.

## Features
- Male and female mannequins to choose from.
- Full-body skin tone selector with 9 natural shades, from porcelain to deep brown.
- Undertone selector (warm, cool, neutral) with simple tests to find yours.
- Clothing items (top, bottom, shoes) that can each be recolored.
- Color palette plus a custom color picker.
- Smart suggestions: recommended colors for the selected skin tone and undertone.
- Auto-style button that applies a suggested outfit in one tap.
- Match indicator showing whether the chosen color is a good fit.

## How it works
1. Open the app and choose a male or female mannequin.
2. Pick the skin tone that is closest to yours.
3. Select your undertone (warm, cool or neutral).
4. Choose an item (top, bottom or shoes) and apply any color.
5. View the suggested colors and tap one to try it on.
6. Use Auto-style for a full suggested outfit.

## Skin tone options
| Name | Hex |
|---|---|
| Porcelain | `#F7E2D1` |
| White | `#EED0B7` |
| Fair | `#DFC0A2` |
| Beige | `#CFA47D` |
| Light brown | `#B77F55` |
| Tan brown | `#96613E` |
| Brown | `#74472F` |
| Deep brown | `#553225` |
| Black | `#352419` |

## Undertones and suggested colors
| Undertone | How to tell | Suggested colors |
|---|---|---|
| Warm | Golden or yellow tint. Veins look greenish. Gold jewelry suits you. | Terracotta, mustard, olive, camel, coral, teal, cream |
| Cool | Pink or blue tint. Veins look bluish. Silver jewelry suits you. | Navy, emerald, lavender, rose, royal blue, plum, icy grey |
| Neutral | A mix of both. Veins look blue-green. Both metals suit you. | Burgundy, teal, dusty rose, forest green, slate blue, soft white |

## Suggestions by skin depth
- **Fair to light:** Soft pastels such as sky blue, blush and sage. Go easy on very pale beige, which can wash you out.
- **Medium to tan:** Rich earthy tones such as rust, deep teal and warm ivory. Avoid colors that match your skin exactly.
- **Brown to deep:** Bright and vivid colors such as bright white, hot pink, cobalt and sunny yellow. Go easy on muddy dark greys and browns.

## Tech stack
| Part | Choice |
|---|---|
| Frontend | HTML, CSS and JavaScript (or React) |
| Mannequin | SVG, so skin and clothing colors can change instantly |
| Hosting | Any static host, no backend needed |
| Data | A simple JSON list of palettes per skin tone and undertone |

## Roadmap
- Version 1: mannequins, skin tones, clothing colors and suggestions.
- Version 2: more clothing items (dress, jacket, hijab, shalwar kameez) and hair colors.
- Version 3: upload a selfie to detect skin tone automatically.
- Version 4: save looks and share them as images.

## Note
These color suggestions are general guidelines, not strict rules. Personal taste and confidence matter most.
