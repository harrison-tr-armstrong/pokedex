# Pokédex

A responsive Pokédex web application built with React, TypeScript and the PokéAPI. Browse Pokémon, search for individual Pokémon, and explore their characteristics and base stats.

## Features

- **Pokémon catalogue:** Browse Pokémon with their images and Pokédex numbers.
- **Pagination:** Navigate through the Pokémon catalogue, displaying 20 Pokémon per page.
- **Search:** Find individual Pokémon by name.
- **Detailed Pokémon profiles:** View official artwork, Pokédex number, types, height, weight, abilities and base stats.
- **Visual stat bars:** Compare Pokémon base stats using progress bars.
- **Loading and error states:** Feedback when data is loading or a request fails.
- **Responsive layout:** Designed to work across desktop and smaller screens.
- **Type-specific styling:** Pokémon types are displayed using individual colours.

## Tech Stack

- **React** – Component-based user interface.
- **TypeScript** – Static typing and improved code maintainability.
- **Vite** – Development server and build tooling.
- **CSS** – Styling and responsive layouts.
- **PokéAPI** – Pokémon data and artwork.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/harrison-tr-armstrong/pokedex.git
   ```

2. Navigate into the project directory:

   ```bash
   cd pokedex
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## API

This project uses the free [PokéAPI](https://pokeapi.co/).

No API key or authentication is required.

The application retrieves paginated Pokémon listings and fetches individual Pokémon details using the URLs provided by the API.

## Project Structure

```text
src/
├── components/
│   ├── PokemonCard.tsx
│   ├── PokemonCard.css
│   ├── PokemonDetail.tsx
│   └── PokemonDetail.css
├── services/
│   └── pokeapi.ts
├── types/
│   └── pokemon.ts
├── App.tsx
├── App.css
└── main.tsx
```
