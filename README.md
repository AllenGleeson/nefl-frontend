# Summit Football League

A website for an amateur football league. Visitors can follow news, league tables, fixtures and results, and club pages. League staff get an admin area to manage all of it.

> **This is a display-only demo.** The Summit Football League is fictional. Its contact details, news stories and about page are placeholder content. Email, phone, sponsor and other outside links are switched off; hover over one to see a note saying so.

**Live demo:** https://allengleeson.github.io/nefl-frontend/

##### Languages:
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)](#)[![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=fff)](#)
##### Frameworks:
[![Next.js](https://img.shields.io/badge/Next.js%2015-000?logo=nextdotjs&logoColor=fff)](#)[![React](https://img.shields.io/badge/React%2019-%2320232a.svg?logo=react&logoColor=%2361DAFB)](#)[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%204-%2338B2AC.svg?logo=tailwindcss&logoColor=white)](#)
##### Libraries:
[![Lucide](https://img.shields.io/badge/Lucide-F56565?logo=lucide&logoColor=fff)](#)[![React Icons](https://img.shields.io/badge/React%20Icons-E91E63?logo=react&logoColor=fff)](#)
##### Hosting:
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222?logo=githubpages&logoColor=fff)](#)[![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=fff)](#)
##### Tools:
[![Node.js](https://img.shields.io/badge/Node.js%2020-339933?logo=nodedotjs&logoColor=fff)](#)[![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff)](#)[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=fff)](#)

## Contents

- [Features](#features)
- [Demo mode](#demo-mode)
- [Trying the admin area](#trying-the-admin-area)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Design notes](#design-notes)

## Features

### Public site

| Page | What it shows |
|---|---|
| **Home** | A news carousel, the latest stories, the league's partners and a short introduction. |
| **News** | Featured stories, a searchable and paginated list of articles, and a page for each article. |
| **Leagues** | Standings for every men's and women's division, plus a grid of head-to-head results. |
| **Fixtures** | Upcoming games and results, which you can filter by league or search by club. Each match has its own page with the score. |
| **Clubs** | Every club in the league. Each club page has the club's details, league positions, honours, a team formation, contacts and a map of its home ground. |
| **About** | The league's story, key milestones and what it stands for. |
| **Contact** | A map, the league's contact details and a message form. |

The site works on phones, tablets and desktops, and supports keyboard navigation and screen readers.

### Admin area (`/management`)

- **Dashboard:** headline figures, quick actions and recent activity.
- **Fixtures, Clubs, Leagues and News:** add, edit and remove items, and select several at once for bulk actions.
- **Users:** invite staff, change roles and suspend accounts.
- **Activity:** a log of changes made in the admin area.
- **Roles:** an *admin* can do everything, and an *editor* can do everything except manage users and delete items. Every delete asks for confirmation first.

## Demo mode

There is no backend. Everything you see comes from mock data in `src/data/`, and nothing you do is saved or sent anywhere:

- Email addresses, phone numbers, sponsor logos, club social links and "Get directions" buttons look normal, but they are not links. Hovering over one shows a "This is a demo site" tooltip.
- The contact form's **Send message** button is disabled.
- Sign-in, registration and the admin area are simulated in the browser. Changes in the admin area last only until you reload the page.

## Trying the admin area

Go to `/login` and sign in with either demo account (they are also shown on the login page):

| Account | Email | Password |
|---|---|---|
| Admin | `admin@summitfl.example` | `admin123` |
| Manager | `manager@summitfl.example` | `manager123` |

In this demo, both accounts see the admin area as an admin.

## Tech stack

| Technology | Used for |
|---|---|
| [Next.js 15](https://nextjs.org/) (App Router) | Routing and pages, exported as a fully static site |
| [React 19](https://react.dev/) | UI components |
| [TypeScript](https://www.typescriptlang.org/) | Type safety across components and data |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling, using colour tokens from a Material 3 theme |
| [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/) | Icons |
| [GitHub Actions](https://github.com/features/actions) and [GitHub Pages](https://pages.github.com/) | Building and hosting the site |
| [ESLint](https://eslint.org/) | Linting |

## Getting started

You need [Node.js](https://nodejs.org/) 20 or later.

```bash
git clone https://github.com/AllenGleeson/nefl-frontend.git
cd nefl-frontend
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the static site into `out/` |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Type-checks the project |

## Project structure

```
src/
├── app/              # One folder per route (thin page files)
│   ├── about/
│   ├── clubs/[slug]/
│   ├── contact/
│   ├── fixtures/[slug]/
│   ├── leagues/
│   ├── management/   # Admin area
│   └── news/[slug]/
├── components/       # Feature components, one folder per page
│   ├── ui/           # Shared building blocks: Button, IconToggle, DemoTip…
│   └── Management/   # Admin shell, tables, selection and dialogs
├── data/             # Mock data: clubs, fixtures, leagues, news, users
├── styles/           # globals.css (theme tokens) and feature stylesheets
└── utils/            # Helpers: asset paths, club and league logos, slugs
public/images/        # Logos, club crests and photos
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy-gh-pages.yml`](.github/workflows/deploy-gh-pages.yml), which builds the static site and publishes it to GitHub Pages.

GitHub Pages serves the site from a sub-path (`/<repo-name>`), so the workflow sets `BASE_PATH` and `NEXT_PUBLIC_BASE_PATH` from the repository name. Image and asset paths in the code go through `assetUrl()` in `src/utils/assetUrl.ts`, so they work both locally and once deployed.

## Design notes

- **Static by design:** there are no API routes or server code, so the whole site can be hosted on any static host.
- **Consistent styling:** colours come from Material 3 theme tokens in `src/styles/globals.css`, and every button uses a shared `Button` component with a fixed set of variants.
- **Ready for a backend:** pages read from the mock data in `src/data/`, so connecting a real API means replacing that data layer, not rewriting the pages.
