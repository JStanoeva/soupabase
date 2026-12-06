<p align="center">
  <img src="public/soupabase-icon.svg" alt="soupabase logo: a green bowl of golden fondue struck by a lightning bolt" width="96" />
</p>

<h1 align="center">soupabase</h1>

<p align="center">
  <b>The open-soup backend platform.</b><br/>
  Build in a weekend. <i>Melt in a second.</i>
</p>

<p align="center">
  🍲 <b><a href="https://jstanoeva.github.io/soupabase/">Taste it live at jstanoeva.github.io/soupabase</a></b> 🍲
</p>

<p align="center">
  <img alt="license: MIT (Melt Into Tora)" src="https://img.shields.io/badge/license-MIT%20(Melt%20Into%20Tora)-3ECF8E?style=flat-square" />
  <img alt="meltitude: 100%" src="https://img.shields.io/badge/meltitude-100%25-F5C451?style=flat-square" />
  <img alt="trainable parameters: 0" src="https://img.shields.io/badge/trainable%20parameters-0-82E8B6?style=flat-square" />
  <img alt="div: centered" src="https://img.shields.io/badge/div-centered-3ECF8E?style=flat-square" />
</p>

---

> [!IMPORTANT]
> **Soupabase is a fictional developer-platform parody. Not affiliated with Supabase.**
> There is no SDK, no backend, no billing and no soup. Okay, there is a little soup.
> `npm install @soupabase/soupabase-js` will not work, and your `node_modules` will thank you.

## 🍲 What is this?

This is the landing page for **Soupabase**, the backend-as-a-service of the Cheese Republic,
lovingly simmered by **Stellarmelt Dairy & Intelligence** for **full-snack developers**.

At first glance it looks like a real developer platform. At second glance you notice
the PostgreSwissQL database, the Rind-Level Security, the Edge Fonductions, and a model
called Chwiii 1.0 whose entire architecture is:

```ts
const chwiii = "🧀";
```

One line. Zero training. Maximum chweese.

## 🧀 The ingredients

| Ingredient | What it does (allegedly) |
| --- | --- |
| **PostgreSwissQL** | A relational dairybase. ACID-compliant fondue transactions. Full of holes, all of them intentional. |
| **Soupabase Auth** | Magic smooch links and Rind-Level Security for your cheeselings. |
| **Realtime Melt** | Watch your chweese melt live, one broadcast smooch at a time. |
| **Bucket Storage** | Store your chweese in actual buckets. |
| **Edge Fonductions** | Serverless logic, served closer to the chweese. Written in TypeSwiss. |
| **AI Chweese** | Cheese embeddings, vector soup search and Reinforcement Learning from Human Smooches (RLHS). |

## 👩‍🍳 Start cooking

You'll need Node.js 20 or newer and an appetite.

```bash
git clone https://github.com/JStanoeva/soupabase.git
cd soupabase
npm install      # real dependencies, no imaginary ones
npm run dev      # warm up the kitchen at http://localhost:5173
```

| Script | What happens |
| --- | --- |
| `npm run dev` | Starts the Vite dev server. The soup simmers on hot reload. |
| `npm run build` | Type-checks with `tsc -b`, then bakes a production bowl into `dist/`. |
| `npm run preview` | Serves the built bowl so you can taste it before serving. |
| `npm run lint` | Runs oxlint. It finds crumbs. |

### 🚀 Serving it (deploy)

Every push to `main` is cooked by GitHub Actions (`.github/workflows/deploy.yml`) and served on
GitHub Pages at **https://jstanoeva.github.io/soupabase/**. Vite builds with a relative `base`,
so the bowl works from any sub-path. No extra seasoning required.

## 🥄 The recipe (stack)

- **React 19** + **TypeScript**, because cheese deserves types
- **Vite** for instant melting
- **Tailwind CSS v4**, with every design token ladled from one `@theme` bowl in `src/index.css`
- **Lucide** icons
- **Motion** for gentle wobbles (it respects `prefers-reduced-motion`, because not everyone likes a jiggly cheese)
- **Geist** and **Geist Mono**, self-hosted through Fontsource
- Original SVG illustrations. No cheese was traced.

## 🗂️ Where things live

```
src/
├── index.css            # design tokens: Soup Green, Fondue Gold, Deep Forest & friends
├── components/          # logo, buttons, copy button, cheese cube, section headings
├── data/                # sample cheeselings (Boopity sends her regards)
└── features/
    ├── nav/             # sticky nav + accessible mobile menu
    ├── hero/            # the bowl-as-infrastructure-hub illustration
    ├── trust/           # fictional cheesemakers of the Meltiverse
    ├── features/        # the bento grid of six ingredients
    ├── playground/      # tabbed recipes + a terminal you can actually type into
    ├── dashboard/       # the kitchen console (one smooch = 100% meltitude, it is the law)
    ├── performance/     # 0 ms* metrics and the Literal Mozzarella Model
    ├── community/       # GitTub, spoon requests, contribution graph
    ├── pricing/         # bowls for every appetite (none are for sale)
    ├── testimonials/    # fictional endorsements, including one "Meow."
    ├── cta/             # the glowing fondue + "create your first soup" demo modal
    ├── footer/
    └── eggs/            # 🥚 shh
```

## 🥚 Easter eggs

We will not tell you all of them. We will tell you some of them.

- Click the logo. Something smol bounces.
- Type <kbd>B</kbd> <kbd>O</kbd> <kbd>O</kbd> <kbd>P</kbd> anywhere on the page.
- Open your devtools console. Someone left you a note.
- Type `smooch` into the recipe terminal. Then try `help`. Then try `rm`.
- Somewhere in the kitchen console's fondue logs, a shy cheeseling is hiding. It likes smooches.

## ♿ Accessibility

Semantic HTML, keyboard-navigable tabs and menus, a focus-trapped modal, visible focus
rings, WCAG-conscious contrast and full reduced-motion support. Every cheeseling deserves
a seat at the table.

## 🤝 Contributing

Spoon requests are welcome. Please:

1. Fork the recipetory.
2. Create a branch (`git checkout -b feature/more-fondue`).
3. Make sure `npm run build` passes with zero TypeScript errors. The soup must not curdle.
4. Open a spoon request and describe your flavour.

Melt conflicts are resolved by fondue-ing both sides together.

## 📜 License

[MIT](LICENSE). That stands for **Melt Into Tora**. It is also a perfectly real MIT license,
so you may use, copy, modify and share this code freely, as long as the notice comes along for the ride.

---

<p align="center">
  Made with chweese, code, and cosmic smooches.<br/>
  © 2026 Stellarmelt Dairy &amp; Intelligence · Long live the Cheese Republic 🧀👑
</p>
