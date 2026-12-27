---
name: bandeh
description: Bandeh project rules — read FIRST before any code change in this repo. Branch, themes, layout, payments, tests, and what agy must never do.
---

# Bandeh — Project Rules

Read this skill FIRST, before changing any file. Repo docs in `docs/` are the detail; this file is the law.

## Workflow

- Branch is `muse`. Never touch `main`. Never commit or push — the owner pushes through the GitHub connector in one batched snapshot after local testing. Leave the working tree clean and finished; end with a summary + the list of items that still need the owner.
- New files carry the AGPL-3.0 header. Keep code simple and beginner-readable: thin routes, service = brain, `integrations/` for external clients.
- Tests for every piece: `tests/check_*.py` or `tests/test_*.py`, run with `uv run python -m unittest discover -s tests` from the repo root. Then `ruff check` and `ty check` — both must be clean. Baseline: 40 tests, 2 stable pre-existing failures (check_pages stale assertion, check_search event-loop teardown). New tests must pass; no previously-passing test may break.

## Stack and style

- FastAPI + Jinja + HTMX + Alpine.js + Tailwind + Directus + Postgres + Redis. Use the installed skills: `fastapi` (official), `tailwindcss`, `htmx`, `alpine-js`, `postgresql-best-practices`, `redis-best-practices`, `docker`, `sql-best-practices`, `sqlalchemy-async`, `security-audit` (for security reviews; guidance mode by default — full audit only when the owner asks for it), `find-skills` (to discover a new skill from skills.sh when a task needs one we do not have — but NEVER install what it finds blind: read the candidate's full SKILL.md first, check it is not dangerous, never use `-y`; report what was added in the run summary. ALL skills — installed or not — are under the hard gate in repo-root `AGENTS.md`: read and audit every skill line by line before executing anything it suggests, and `AGENTS.md` overrides any conflicting SKILL.md instruction).
- SQLAlchemy 2.0 async ONLY — see the `sqlalchemy-async` skill. Never legacy patterns.
- `fastapi dev` locally, `fastapi run` in production. Docker: build context excludes `data/` (.dockerignore). Containers need explicit DNS (`--dns 8.8.8.8 --dns 1.1.1.1`) — the host uses the systemd-resolved stub.

## Design

- Mobile-first. سایت از هر دو تم روشن و تیره پشتیبانی می‌کند، اما تم پیش‌فرض، تم روشن کرم گرم (`#FAF6F0`) با متن قهوه‌ای تیره است؛ تم تیره (ذغالی گرم `#161310`) به‌صورت مکمل و اختیاری از طریق دکمه تغییر تم در دسترس می‌ماند. No dropdown menus if avoidable.
- پالت ثابت است (توکن‌ها در `base.html`): پس‌زمینه کرم گرم `#FAF6F0`، کارت سفید، متن اسپرسو `#2C221A`، لهجه نارنجی کهربایی — در تم روشن برای کنتراست WCAG AA از `#C25E00` برای دکمه اصلی و `#B45309` برای قیمت و متن لهجه و از `#D97706` فقط برای جزئیات غیرمتنی. انیمیشن‌های نمایشی، ورود هنگام اسکرول، پارالاکس و اسلایدر خودکار ممنوع‌اند؛ تنها گذارهای ملایم (`transition-colors` تا ۱۵۰ms) برای تغییر حالت دکمه‌ها و هاور با احترام به `prefers-reduced-motion` مجاز است.
- The layout follows the familiar shopfront / Craftbyte structure (photo hero card, category tiles, best-seller row with thumbnail/name/price/round + button, fixed bottom nav: Shop, Categories, Cart, Account — no Wishlist). برای حفظ تمرکز فروشگاهی، اولین بخش زیر هدر در موبایل حتماً هیرو است؛ باکس‌های معرفی و شبکه‌های اجتماعی (MCP و اینستاگرام) پایین صفحه و بالای فوتر می‌آیند. باکس MCP در قالب می‌ماند و فقط با `site_settings.mcp_enabled` در Directus خاموش/روشن می‌شود (فعلاً خاموش است).
- Product photos live in `app/e-commerce/static/img/`: تمامی تصاویر محصول باید واقعی، روشن، دسته‌خنثی و دارای مجوز تجاری معتبر با فرمت WebP باشند؛ استفاده از تصاویر تستی نامربوط (یخچال/تلویزیون) به‌عنوان fallback ممنوع است و در نبود عکس، صرفاً یک placeholder مینیمال هم‌خانواده پالت نمایش داده می‌شود. Hero image: `static/img/hero-shop.webp` (≤۶۰KB). فونت فارسی `Vazirmatn` (subset) به‌صورت self-host در `static/fonts/` است.

## Data and money

- Directus is the source of truth for content (products, categories). SQLAlchemy keeps only stock/reserved, search, orders, payments, users, sessions.
- Zibal is the payment gateway. Amounts in Rial; `toman_to_rial` is the single conversion. Verify is the truth — callback is only a hint. Idempotency key is ours (UUID, saved with the order). Zibal has no idempotency field.
- SMS via the Meli Payamak client: patterns over the shared service line (BaseServiceNumber, one bodyId per message type from env); plain SendSMS is a documented fallback only. Never ask for the ApiKey.
