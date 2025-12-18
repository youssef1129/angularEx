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

### ▶️ Run with Docker

Build and start the app using Docker (requires Docker installed):

```bash
# Build the image and Run the container with docker compose

docker-compose up -d
```

Then open [http://localhost:4201](http://localhost:4201) in your browser.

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

## 🛡️ Admin Dashboard

- 📊 **Global statistics**: users, orders, revenue
- 🏆 **Top products**: best sellers and revenue
- 🧾 **Recent orders**: latest order list with status
- 🔗 Accessible at `/admin/dashboard`
- 🧪 Storybook story: `AdminDashboard` for visual review
- 🛠️ Mock API endpoint: `/api/admin/stats` (see MSW handlers)

---

## 🧩 Storybook Components

- `ProductCardComponent` – displays product info (name, price, rating)
- `ProductsListComponent` – table with pagination and ordering
- `AdminDashboard` – admin analytics and order management

Run Storybook to preview reusable UI blocks visually.

---

## 🧹 Scripts

| Command             | Description                         |
| ------------------- | ----------------------------------- |
| `npm start`         | Run dev server                      |
| `npm run build`     | Build for production                |
| `npm run storybook` | Launch Storybook                    |
| `npm run test`      | Run unit tests                      |
| `npm run lint`      | Run linter                          |
| `npm run ci`        | Run CI pipeline locally (see below) |

---

## 🧪 Testing

Run all unit tests:

```bash
npm test -- --watch=false
```

---

## 🧹 Linting

Run the linter (if configured):

```bash
npm run lint
```

---

## 🚦 Continuous Integration (CI)

A GitHub Actions workflow runs on every pull request to the `master` branch. It will:

- Install dependencies
- Lint the code
- Run unit tests
- Build the app

You can find the workflow in `.github/workflows/ci.yml`.

To run the same steps locally:

```bash
npm ci
npm run lint --if-present
npm test -- --watch=false
npm run build
```

---

## 🧡 Author

Made with Angular, Material & Tailwind — for modern frontend development.
