# Post-hero fixes

Apply after the holiday revamp and full-screen hero patches. Includes six gallery HD delivery assets and the existing logo. No environment file overwrite. Legacy broken URLs are mapped to local assets, including values already set in `.env.local` or `.env`. Custom URLs remain untouched.

- Custom 404 now passes a configured film; HeroVideo also guards invalid/missing films.
- Explicit Turbopack root assumes commands run from this project directory; reinstall dependencies with dev server stopped if resolution still fails.
- Browser extension hydration warning: test in a clean Chrome profile or with extensions disabled. Do not suppress React warnings globally.
- npm audit reported four vulnerabilities; audit details are needed before dependency changes. Do not run `npm audit fix --force` blindly.
- Five photos matched by filename; IMG_3200 was not in the gallery archive, so approved IMG_3201 (outdoor dining) is substituted. Assets are unchanged HD delivery bytes, not original RAW/full-size files.
- The archive check treats these six local files as repaired; all other WordPress URLs still require verification and archiving.

## Image provenance

| Old path | Gallery source | Local path | SHA-256 |
|---|---|---|---|
| nyota-gallery/set-1/IMG_2587-scaled.jpg | https://nyotasprings.com/wp-content/uploads/nyota-gallery/set-8/IMG_2587-scaled.jpg | /media-repairs/IMG_2587-scaled.jpg | 46df2e6c1ffe58b13eaaffc5e5badeb8b66b7ac6e68898f1284ce9ef4dc7985b |
| nyota-gallery/set-10/IMG_3899-scaled.jpg | https://nyotasprings.com/wp-content/uploads/nyota-gallery/set-10/IMG_3899.jpg | /media-repairs/IMG_3899.jpg | 2c4df5d4d107c83f2e2c441bbfb7e45a3d46e750ecf11c419fadae5cacfbb9e2 |
| nyota-gallery/set-10/IMG_3940-scaled.jpg | https://nyotasprings.com/wp-content/uploads/nyota-gallery/set-10/IMG_3940.jpg | /media-repairs/IMG_3940.jpg | d44dbc27a8bd1cc96840806a035d8b19509106c7f04946933adfdbdab0f2598c |
| nyota-gallery/set-6/IMG_4437-scaled.jpg | https://nyotasprings.com/wp-content/uploads/2026/09/IMG_4437.jpg | /media-repairs/IMG_4437.jpg | d40b38f24ac3485213727efc09573e21706447a16ed1dd140301eef3df012805 |
| nyota-gallery/set-6/IMG_4485-scaled.jpg | https://nyotasprings.com/wp-content/uploads/2026/09/IMG_4485.jpg | /media-repairs/IMG_4485.jpg | 9cede35efda8823b52c2b8d0bbf3ad60fdee5b7ab87ffb34c6428c8b19eb0ff1 |
| nyota-gallery/set-7/IMG_3200-scaled.jpg | https://nyotasprings.com/wp-content/uploads/nyota-gallery/set-9/IMG_3201.jpg | /media-repairs/IMG_3201.jpg | 5c57de0a3486140e21005b8053de32e234b4e3376fc96385c5d85bcb71e37b1f |
