# Frontend design system

Mobile-first shop frontend in the warm, familiar shopfront style: warm cream
light (default) with a warm charcoal dark complement and an amber-orange accent.

## Themes

CSS variables in `templates/base.html`. Light is the default:

- Light (default): page `#FAF6F0`, cards `#FFFFFF`, subtle `#F3ECE1`, border
  `#E6DDD0`, text `#2C221A`, muted `#6B5E52`; accent text/price `#A34E00`,
  CTA background `#A34E00` (hover `#8A3E00`), non-text accent `#D97706`.
- Dark (complement): page `#161310`, cards `#211D18`, subtle `#2B2620`, border
  `#363029`, text `#F5F0E8`, muted `#ACA296`; accent `#F59E0B`, text accent
  `#FBBF24`.
- Font: Vazirmatn (Persian subset, weights 400/700) self-hosted in
  `static/fonts/` with `font-display: swap`.

The toggle stores the choice in localStorage under `bandeh-theme`. A small
script in the page head reads it before paint, so there is no flash. No
dropdown menus; motion is limited to soft color transitions (<=150ms) on
buttons/hover, disabled under `prefers-reduced-motion`.

The homepage order is hero (bright photo, CTA to categories), categories
(3-column neutral icon grid), best sellers (horizontal cards), trust badges,
then the compact Instagram box (and the MCP box, shown only when
`site_settings.mcp_enabled` is on in Directus) above the footer.

## Shared pieces

- `templates/base.html`: header (brand, theme toggle, cart counter badge, auth
  links), footer, and the component classes: `.theme-btn-accent`,
  `.theme-btn-secondary`, `.theme-badge`, `.theme-input`, cards, price display.
- `static/js/shop.js`: theme switching and the cart draft
  (`bandeh-cart-draft`, `{id, name, qty}`, no prices) plus the quantity stepper.
- `templates/landing.html`: the catalog now uses the shared header/footer and
  the design system cards. Product cards link to the product page.

## Product page

- `GET /product/{id}` renders `templates/product.html`: photo or placeholder,
  name, description, category name, tag badge, stock badge, price in Persian
  digits with the تومان label, quantity stepper, Add to Cart (localStorage draft).
- `GET /products/{id}` keeps returning JSON, except when the browser asks for
  HTML (`Accept: text/html` or `?format=html`) — then it renders the same page.
- The category is resolved to its real name by `DirectusClient.get_category_map`
  (Directus sends the category relation as an integer id). The map is cached in
  memory and in Redis for 300 seconds.

## Backend fixes shipped with stage 1

- The app could not reach Postgres from the web container: `get_engine` in
  `db/session.py` swallowed every settings error and silently fell back to a
  `localhost` URL. `env_settings.py` lives at the repo root and was not
  importable from the app directory. Fixed with `PYTHONPATH=/app:/app/app/e-commerce`
  in `compose.yaml` and the `dockerfile`, plus a retry import in `get_engine`,
  which now raises a loud `RuntimeError` instead of the silent fallback.
  A missing product now returns 404 instead of 500, and the database fallback
  works when Directus is down.

## Tests

- `tests/test_product_page.py`: 5 tests (HTML page 200 + name + price, controls
  and badges, database fallback, JSON route unchanged, missing product 404).
- `tests/test_health.py`: 1 test for `GET /health`.
- `tests/test_hardening.py`: 1 test that the Directus client resolves an integer
  category id to the category name.
