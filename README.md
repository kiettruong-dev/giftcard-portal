# Giftcards Portal

## Technology Stack

- **Frontend Framework:** React
- **Language:** TypeScript
- **UI Library:** Ant Design
- **State Management:** React Query
- **Routing:** React Router
- **Build Tool:** Vite
- **Package Manager:** npm / yarn

---

## Project Structure

```
fiat-gateway-portal/
├── src/
│   ├── api/              # API service definitions
│   ├── assets/           # Static assets
│   ├── components/       # Reusable UI components
│   ├── constants/        # Global constants and enums
│   ├── hooks/            # Custom React hooks
│   ├── layouts/          # Layout components
│   ├── pages/            # Application pages
│   ├── routes/           # Route definitions
│   ├── services/         # Business logic and data services
│   ├── styles/           # Global styles
│   ├── utils/            # Utility functions
│   └── main.tsx          # Application entry point
├── public/               # Public assets
├── .env.example          # Environment variables template
├── package.json
└── README.md
```

---

## Environment Configuration

Create an `.env` file based on `.env.example`:

```
VITE_BASE_URL               # API service
VITE_BASE_ROLE_KEY          # String is 16 characters
VITE_BASE_ACCESS_KEY        # String is 16 characters
VITE_BASE_SECRET            # String is 16 characters
VITE_BASE_POSITION_SECRET   # Numbers greater than 0
```

---

## Installation & Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## Build & Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Deployment can be done via:

- Static hosting (Nginx, CDN)
- Containerized deployment (Docker)

---

## Template

// outsource
// components
// hooks
// function
// constants
// styled
// -------------------------- VAR ---------------------------
// -------------------------- STATE -------------------------
// -------------------------- FUNCTION ----------------------
// -------------------------- EFFECT ------------------------
// -------------------------- RENDER ------------------------
// -------------------------- MAIN --------------------------
