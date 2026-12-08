# Kartavya Technology website

## Marketing materials: facts to use

Read this before writing any brochure, flyer, post, deck or other marketing material for Kartavya Technology, and use these values exactly. Do not copy contact details or the company name from older material, from `src/data/`, or from memory.

| What | Use |
|---|---|
| Contact number | **+91-9620594287** |
| Email | hello@kartavyatech.com |
| Website | kartavyatech.com |
| Legal name | Kartavya Technology is the trade name of **Inferex Pvt Ltd** (spelled "Inferex", not "Infrex") |
| Office | 419, Asset Alcazar, Sarjapur Road, Bengaluru, Karnataka, India |

- Product facts, features and prices come from each product's own site (boliye.world, smartleads.in), not from this repository. Quote prices as listed there, and say that they exclude 18% GST.
- Label illustrative conversations as "illustrative, not real data".
- Where a figure or claim cannot be checked against one of those sources, leave it out and ask.
- Source for the brochure is `marketing/src/brochure.html`; rebuild the PDF with `python3 marketing/src/build_brochure.py`.

**Known to be out of date:** the flyer sources `marketing/src/post-1-missed-sales.html`, `post-2-product-showcase.html` and `post-3-dpdp.html` (and their PNGs) still show the old number, and the website's About page and page descriptions say "Infrex". Fix these before reusing them.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
