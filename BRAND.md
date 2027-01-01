# Simply Cats brand palette

Sampled December 31, 2026.

## Extracted colors

| Color | Hex | Source |
|---|---|---|
| Logo black | #050608 | [Website logo](https://simplycats.org/images/site/simply-cats-logo.png), most common opaque dark pixel. The logo is black with a light outline on transparency. |
| Logo light outline | #F3F3F3, #FBFCFC | Same logo file. |
| Facebook and Instagram avatars | #FFFFFF, #000000 | [Facebook](https://www.facebook.com/simplycats/) and [Instagram](https://www.instagram.com/simplycatsboise/) profile pictures: black logo on white. YouTube uses the same artwork. |
| Facebook cover navy | #001E35, #002037 | [Facebook](https://www.facebook.com/simplycats/) cover graphic, sampled from the dark navy script lettering. |
| Facebook cover blues | #6C9BBD, #A6C0D4, #B8D9ED | Dominant sky colors in the same seasonal Facebook cover photo. The photographic blues are not separate logo colors. |
| Primary blue | #005B9A | [Current website CSS](https://simplycats.org/site1801_css_yaml/consolidated): `--sc-blue`, blue buttons, catabase profile boxes, active tabs. |
| Dark blue | #00426F | Current website CSS: `--sc-blue-dark`. |
| Light blue | #E6F0F7 | Current website CSS: `--sc-blue-light`. |
| Lime green | #A1CC45 | Current website CSS: `--sc-green`, default and green buttons. #A1CC42 is a nearby variant used for green text. |
| Red | #AB0303 | Current website CSS: links, selected navigation, red buttons, footer social icons. |
| Charcoal text | #2F3237, #2D2D2D | Current website CSS: body text and pre-header background. |
| White | #FFFFFF | Current website CSS: header and page background. |
| Borders | #D7E2EA | Current website CSS: card borders. |
| Site icon | #C71C22, #FAF9F7 | [Website icon](https://simplycats.org/images/site/favicons/android-chrome-192x192.png): white cat on red. |

Instagram has no separate cover image. Social profile images were downloaded from the public accounts linked by simplycats.org.

## Derived tones and use

- Page background #F7FAFC and alternate sections #EAF2F8: light tints derived from the brand blue.
- Green tint #F0F7DF, lighter green hover #B9DC6B, dark green text #3C5C0D.
- Links are #AB0303 and become #005B9A on hover.
- Muted text #4D5963; footer text #D3E3EF; modal and card borders use blue and green tints.
- Header: white, with the original transparent logo enlarged. The footer places the same logo on a white panel so its black lettering remains visible.

## Fonts

Headings, navigation, and buttons use Fira Sans; body text uses Noto Sans. Both are the fonts loaded and used by simplycats.org. The handwritten logo itself is unchanged.

## Contrast

| Foreground | Background | Ratio |
|---|---|---|
| #050608 | #A1CC45 | 10.85:1 |
| #FFFFFF | #005B9A | 7.09:1 |
| #AB0303 | #FFFFFF | 7.65:1 |
| #AB0303 | #EAF2F8 | 6.76:1 |
| #3C5C0D | #F0F7DF | 6.99:1 |
| #A1CC45 | #00426F | 5.59:1 |
| #A1CC45 | #001E35 | 9.08:1 |

## Logo cat artwork

The sitting black cat and its curled tail were traced directly from the original [Simply Cats logo](https://simplycats.org/images/site/simply-cats-logo.png). Vector variants are in `assets/brand/`:

- `cat-full.svg`: complete sitting cat with tail, used for watermarks, the 404 page, and the donate modal.
- `cat-tail.svg`: a tapered swash beneath headings, ending in the inward curl of the logo cat's tail. Blue on light backgrounds and green on dark backgrounds.
- `cat-icon.svg`: a compact, simplified version of the full sitting cat with pointed ears and a thickened curled tail, used for small icons, list bullets, action cards, the mobile action bar, and the favicon.

Each variant also has navy and white files. `favicon.svg` shows the compact version of the complete cat.

## Signature asset set

The logo cat and its curled tail are the site's signature system, applied on all 8 pages. New files in `assets/brand/`:

- `spot-adopt.svg`, `spot-foster.svg`, `spot-volunteer.svg`, `spot-give.svg`: the logo cat with one prop (heart, house, hand, gift), used on the home "Four ways to save lives" cards.
- `pattern-cats.svg`: tile of tiny logo cats and tails for the stats band, newsletter band, and donate impact band.
- `stat-curl.svg`: tail curl wrapping each stat number.
- `button-curl.svg`: curl underline that draws in under buttons on hover and keyboard focus.
- `frame-ear-left.svg`, `frame-ear-right.svg`: cat ears that sit flush on the top border of photo cards and frames.
- `divider-tail.svg`: section divider whose hairlines flow into the tail curl.
- `footer-cat.svg`: the logo cat used for the footer-edge treatment (black cat, green tail hanging into the footer).
- `og-image.png`: 1200x630 social share image with the real logo and the hero photo inside the cat-shaped window.

Also built from `cat-full.svg` as a CSS mask: the home hero cat photo window (hero photo and video show through the cat) and the giant lime cat on inner-page heroes. A continuous tail line runs down the right edge on screens 1320px and wider and draws as you scroll; with reduced motion it is fully drawn.

