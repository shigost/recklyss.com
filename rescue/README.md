# Universe rescue

A static copy of the live Universe site at recklyss.com, captured December 29, 2026. Plain HTML, CSS, and JavaScript with no build step.

It lives in its own `rescue/` folder on the `universe-rescue` branch, so the 3D site in the repo root is untouched. **Do not merge, deploy, or change DNS without Alyssa's explicit go.**

To preview: `python3 -m http.server 8000 --directory rescue`, then open http://localhost:8000. All links are relative, so the folder's contents can be moved to any site root as they are.

## Pages

Home, `stills/`, `resume/`, `projects/`, `projects/gallery/`, `art/`, `services/`, `space/`, `contact/`, `project-hobbs/`, `gaming/`. The live Contact page is one long scroll, so `contact/form/`, `contact/services/`, and `contact/privacy/` redirect to their sections of it.

## Swapping in the originals

The images in `media/` are stand-ins captured from the live site, up to about 1,200px. Replace each with the file from the Universe media download, keeping the same file name. Universe's own ID for each one is below.

| File | Universe asset ID |
| --- | --- |
| home-r.jpg | fa3879f5-fb6e-4ed6-bb2a-cdfd7003661f |
| home-tiger.jpg | b7a08067-930a-4a31-b002-4d6c5a5c0dcd |
| home-stills-logo.png (cropped to the circle, transparent) | bd76e4c1-da8f-44ba-8433-1cf383adbdc0 |
| home-destination.jpg | 7f4a5400-e519-4059-9f5e-201fd4c77b29 |
| stills-hero.jpg | eea8bd07-621a-4230-b881-aa6c1b97bb21 |
| stills-portrait.jpg | c07e0b49-f893-43e2-a3de-c1a9623f7058 |
| stills-hologram.jpg | 7be81cb5-bf60-42bc-b5ec-7727c8e2f90e |
| resume.jpg | 377E0BC2-F02B-4C8B-91C6-F601BCD25E57 |
| projects-nh.jpg | e4e45aa8-382c-46cd-b8b9-5e718d091729 |
| services-figure.jpg | 8d5ef16e-6f70-4cc3-8735-8b726f66a0a2 |
| services-shoutout.jpg | 3964cde6-fe8d-456c-966f-a9b663153708 |
| art-colors.jpg | 0e66b04f-e889-4b33-94e6-dddec31406e1 |
| art-sonoran.jpg | 2dee3ed5-725a-4217-a591-bd2c34918f40 |
| art-blossomed.jpg | a90f2a6c-c9a6-493d-abdd-53f00434651e |
| art-scottsdale-1.jpg | 998d7e63-e64d-426f-9ab3-562202e0261d |
| art-scottsdale-2.jpg | 5cde5e57-ce60-4bf3-8529-eb0a37fe608f |
| art-scottsdale-3.jpg | 33eb267c-6c58-463a-aa7c-7def5e55bbca |
| art-scottsdale-4.jpg | a42444cc-25a1-45bb-abd8-e406a2cc4d97 |
| art-scottsdale-5.jpg | 73171894-034b-4c44-a0dd-99e611d4b0b6 |
| contact-hero.jpg | fd90b5fe-98a6-4937-ab09-d807efa6f116 |
| contact-study-1.jpg to -6.jpg | 15d075de, b9ac508a, 10200e5b, 9ece34fa, e0ed12fc, 4be3b8dd |
| hobbs-hero.jpg | 66ece3f7-9924-4366-aaf0-2dcaf346019c |
| hobbs-wordmark.jpg | 69a0d738-7127-4d2c-93af-a482b519ca1a (cropped top and bottom) |
| hobbs-old.jpg | be36b6f9-3019-4fe8-a2cb-b2eca91641c8 (cropped top and bottom) |
| hobbs-new.jpg | c1f9e76c-f492-4517-b708-affb3edbeea8 (cropped top and bottom) |
| hobbs-tips.jpg | 2043531d-41d4-4a6a-a89a-da6ae4f9fb2b (cropped top and bottom) |
| hobbs-prior-1.jpg to -4.jpg | 6c7edd92, 6fc06460, 15ea8e46, 54db2621 |
| hobbs-system-1.jpg to -10.jpg | d301a5d9, 03a0f06d, bf4c69f6, f112e80d, dd998324, a5ad4b58, ace9a36c, 329eae43, e946b28e, c492a460 |
| hobbs-photo-1.jpg to -6.jpg | 1EDF70F7, A35380DB, 9FC14E56, 1BFFDDBA, 03360104, 4D23A769 |
| hobbs-logo-1.jpg to -8.jpg | a873a813, 75cbd2c3, ea6dc517, 0bebcd48, ce5076cf, 94a5af84, c4268e44, d1b8eadf |
| hobbs-mark-1.jpg to -9.jpg | af1d784f, 1d8f4b2a, e0901f34, e6d69121, 58a1d0e7, 06765c9d, 9be17d96, 79b3c303, 4a5374f7 |
| hobbs-social-1.jpg to -5.jpg | 2a1f779f, fa067150, 8352d305, 6ae5e73f, 99e8ec41 |
| gaming-hero.jpg | 8d57a692-5235-4295-ba46-4c5157cd80f6 |
| gaming-art-1.jpg to -9.jpg | f03616c9, 47f120ba, ca1d8849, 8c61ed1d, 29b9d619, 7b3b9966, a9ed2202, 5b0bf3c1, 50fca8af |

The `gallery-*.png` badges are captures of a logo and its starburst together, so replace those only with a matching composite. `gallery-header.jpg` came from Unsplash. The home, services, gallery, and contact GIFs load from Giphy, with `gif-*-poster.jpg` stills behind them.

### What still needs the original media download

The 83 images in the table above, plus the two videos below. The tall logos, photos, and paintings gain the most, because their captures are only about 540 to 970px wide. The ten `hobbs-system-*` files are about 1,365px wide, the size Universe shows them, so they matter least.

### Two videos still to save

`gaming/` has two videos that could not be downloaded here, so stills show in their places: `gaming-intro.jpg` (looping forest scene) and `gaming-shigost.jpg` (39 seconds, with player controls). Save both before Universe closes and put them in `media/` as `gaming-intro.mp4` and `gaming-shigost.mp4`. Then replace each still's `<img>` in `gaming/index.html` with a `<video>`, using the still as the poster.

## What differs from the live site on purpose

- Every em dash in the page text is gone, including the one in the intro line.
- The mailing list and inquiry form open an email to info@recklyss.com, because Universe's form service ends with the old site. The file upload is replaced by a note to attach the brief.
- The live Contact page has a tall blank area between the form and the GIF row. It is closed up here.
- The home mini game is a recreation. Its original code was not available.
- "Design Portfolio" pointed at a page that no longer exists, so it now opens the gallery.
- "Services" and "Projects" page titles replace mismatched ones ("Shop Under Construction" and "Services").
- The Project Hobbs paragraph with two em dashes uses commas instead.
- The Gaming email box and Donate button open an email to info@recklyss.com. The live Donate button's payment destination was not visible.
- The 2D and 3D painters are recreations. Their original code was not available, and how the live brushes look could not be checked.
- The Project Hobbs logo slideshow has visible dots. The live ones are white on white.

Kept as they are on the live site, for the January cleanup: "COMING JULY 2026" and "togther".
