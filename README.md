<div align="center">

# Maghraoui Restau
### Restaurant Ordering & Multi-tenant Storefront

An interactive restaurant storefront with a categorized menu, shopping cart, account flows, and tenant-aware dashboard routes.

[![Live Demo](https://img.shields.io/badge/Live-Demo-16A34A?style=for-the-badge)](https://restaumaghraoui.netlify.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)

</div>

## Overview

A restaurant ordering web application built with React and Firebase. The storefront supports a demo fallback as well as tenant-aware data, with separate customer and dashboard experiences.

## Features

- Categorized menu and featured items.
- Shopping cart with quantity updates, item removal, combos, and drinks.
- Cart persistence in local storage.
- Authentication flow and protected dashboard routes.
- Tenant-aware storefront data with demo fallback.
- Dashboard pages for overview, orders, menu, and settings.
- Firestore and Storage security rules with automated rule-test scripts.

> The repository distinguishes demo orders from orders saved for a live tenant. It does not advertise a payment gateway.

## Tech Stack

- React 19, TypeScript, Vite, React Router
- Firebase Authentication and Cloud Firestore
- Framer Motion, Tailwind CSS 4

## Run Locally

Requirements: Node.js and npm.

\`\`\`bash
git clone https://github.com/mohamed-aziz-maghraoui/restaumaghraoui.git
cd restaumaghraoui
npm install
npm run dev
\`\`\`

\`\`\`bash
npm run build
npm run lint
npm test
npm run test:rules
\`\`\`

## Structure

\`\`\`text
src/
  components/  # Storefront, cart, auth and shared UI
  context/     # Authentication context
  hooks/       # Reusable hooks
  lib/         # Cart, tenant, auth and data helpers
  pages/       # Storefront and dashboard pages
functions/     # Firebase functions
\`\`\`

[Live Demo](https://restaumaghraoui.netlify.app) · [Source Code](https://github.com/mohamed-aziz-maghraoui/restaumaghraoui)
