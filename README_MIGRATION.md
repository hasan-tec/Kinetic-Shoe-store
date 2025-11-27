# Kinetic Shop Migration

This project was migrated from a single HTML file to a Next.js application.

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run development server:
    ```bash
    npm run dev
    ```

3.  Build for production:
    ```bash
    npm run build
    npm start
    ```

## Structure

-   `app/`: Next.js App Router pages and layouts.
    -   `globals.css`: Contains the custom design tokens (neon colors) and global styles (cursor, typography).
    -   `layout.tsx`: Global layout including Navbar, Footer, and Context Providers.
-   `components/`: React components.
    -   `ui/`: specialized UI components like Cursor and Toast.
-   `context/`: React Context for global state.
    -   `CartContext`: Manages cart state.
    -   `CursorContext`: Manages custom cursor variants.
-   `data/`: Static product data (migrated from the Vue script).
-   `types.ts`: TypeScript definitions for Product and CartItem.

## Key Features Ported

-   **Custom Cursor**: Re-implemented using GSAP and a global Context.
-   **Cart Drawer**: Fully functional with add/remove logic.
-   **Animations**: Marquee and hover effects preserved via Tailwind and CSS.
-   **Design**: Pixel-perfect migration of the Brutalist aesthetic using Tailwind CSS.
