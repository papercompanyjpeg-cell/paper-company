# Paper Company™

> This Company Does Not Exist.

A fictional company-themed apparel EC site. Built with Next.js, TypeScript, and Tailwind CSS.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Adding Products

Edit `/data/products.ts`. Copy an existing product object and update:

- `id` — unique string
- `slug` — URL-safe identifier (used in `/product/[slug]`)
- `name` / `description` / `jpDescription`
- `price` — in JPY (integer)
- `status` — see status options below
- `sizes` — array of strings
- `dropId` — which Drop this belongs to
- `companyName` — which fictional company issued it

**Product status options:**
- `"now-hiring"` — teaser / pre-launch
- `"in-operation"` — available for purchase
- `"filing-bankruptcy"` — last chance
- `"bankrupt"` — no longer available
- `"sold-out"` — sold out

---

## Adding Fictional Companies (Drops)

Edit `/data/companies.ts`. Add to the `companies` array (active) or `archivedCompanies` (past).

**Company status options:**
- `"preparing"` — pre-launch
- `"now-hiring"` — recruiting / teaser
- `"in-operation"` — currently selling
- `"filing-bankruptcy"` — final drop phase
- `"bankrupt"` — archived / closed
- `"archived"` — long-term archive

---

## Shopify Integration

When ready to connect Shopify:

1. **Product variant IDs** — add `shopifyVariantId` to each product in `/data/products.ts` (field already exists, currently `null`)

2. **Add to Cart** — replace the `addToCart` logic in `/lib/cart.ts` with Shopify Storefront API calls

3. **Checkout** — replace the `onClick` placeholder in `/app/cart/page.tsx` and `/components/CartDrawer.tsx` (marked with `// TODO: Replace with Shopify Checkout URL`) with Shopify checkout URL creation via the Storefront API

4. **Storefront API client** — create `/lib/shopify.ts`:
   ```ts
   // Add NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN to .env.local
   ```

---

## Replacing the Logo

Place your logo at `/public/logo.png`.

- Recommended: black serif text on transparent background
- Display size: height ~32px, auto width
- Used in `components/Header.tsx`

---

## Environment Variables

Create `.env.local` for future integrations:

```
# Shopify (add when ready)
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=your-token
```

---

## Project Structure

```
/app              Pages (App Router)
/components       Reusable UI components
/data             Product, company, and copy data
/lib              Cart logic, price formatting
/public           Static assets (logo, images)
```

---

## Disclaimer

All "bankruptcy" and "company dissolution" language on this site is fictional brand concept content. No real legal bankruptcy proceedings are involved.

本サイト上の「倒産」表現は、Paper Companyのコンセプト演出です。実在する法人の破産・倒産手続きではありません。
