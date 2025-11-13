# 🛍️ My Shop (Angular + Material + Tailwind)

A modern Angular application featuring **product listing**, **rating display**, and **authentication** — built with **Angular 18**, **Material UI**, **TailwindCSS**, and **Storybook**.

---

## 🚀 Features

- 🧩 **Standalone Angular Components**
- 🎨 **Angular Material** + **TailwindCSS** styling
- 🔁 **Signals**, `@defer`, and modern Angular template syntax (`@if`, `@for`, `@let`)
- 📦 **Products List** with pagination, sorting, and rating
- 💬 **ProductCard** and **ProductsList** (Storybook-ready presentational components)
- 🔐 **Authentication system** (login/logout with token storage)
- ⚙️ **Reactive services** with RxJS and BehaviorSubjects
- 🔄 **HTTP Interceptors** for token handling and refresh logic (optional)

---

## 🧰 Tech Stack

- **Angular 18+**
- **RxJS**
- **Angular Material**
- **TailwindCSS**
- **Storybook**
- **TypeScript**

---

## 🧑‍💻 Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run the development server

```bash
npm start
# or
ng serve
```

The app runs by default on [http://localhost:4200](http://localhost:4200).

### 3️⃣ Run Storybook

```bash
npm run storybook
```

Then open [http://localhost:6006](http://localhost:6006) to view the UI components.

---

## 🧱 Project Structure

```
src/
├── app/
│   ├── services/          # Products & Auth services
│   ├── components/
│   │   ├── products/      # Main products feature
│   │   ├── products-list/
│   │   └── product-card/  # Simple UI card for a product
│   └── types/             # Global interfaces
├── styles.css             # Tailwind setup
└── main.ts                # Entry point
```

---

## 🔑 Auth Flow

- User logs in via `/auth` → gets token saved to `localStorage`
- AuthService exposes reactive `token$` and `isAuthenticated`
- Logout clears tokens and redirects to `/auth`

---

## 🧩 Storybook Components

- `ProductCardComponent` – displays product info (name, price, rating)
- `ProductsListComponent` – table with pagination and ordering

Run Storybook to preview reusable UI blocks visually.

---

## 🧹 Scripts

| Command             | Description          |
| ------------------- | -------------------- |
| `npm start`         | Run dev server       |
| `npm run build`     | Build for production |
| `npm run storybook` | Launch Storybook     |
| `npm run test`      | Run unit tests       |

---

## 🧡 Author

Made with Angular, Material & Tailwind — for modern frontend development.
