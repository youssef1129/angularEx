# 🅰️ Angular 20 App — Material UI + Tailwind + Storybook

A modern Angular 20 project using **Angular Material** for UI, **Tailwind CSS** for utility styling, **RxJS** for global state, and **Storybook** for component documentation.

---

## 🚀 Features

- ✅ Angular 20 with standalone components
- 🎨 Angular Material + Tailwind CSS styling
- 🔁 RxJS-based global state (auth, products)
- 💬 Storybook integration for visual component testing
- 🧱 Modern control flow: `@defer`, `@let`, `@if`
- 🔐 Auth service with token persistence in `localStorage`
- 🛍️ Product list using `MatTable` and deferred loading

---

## 🧩 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── login-form/
│   │   │   ├── login-form.component.ts
│   │   │   ├── login-form.component.html
│   │   │   └── login-form.stories.ts
│   │   ├── products/
│   │   │   ├── products.component.ts
│   │   │   ├── products.component.html
│   │   │   └── products.stories.ts
│   │   └── product-detail/
│   │       ├── product-detail.component.ts
│   │       └── product-detail.component.html
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── products.service.ts
│   └── app.routes.ts
└── styles.css (Tailwind entry)
```

---

## ⚙️ Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/yourusername/angular20-material-storybook.git
cd angular20-material-storybook
```

### 2️⃣ Install dependencies

```bash
npm install
```

---

## 🧵 Setup Environment

For Angular, use `environment.ts` instead:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api',
};
```

---

## 🎨 Tailwind CSS Setup

Tailwind is already configured (via `postcss.config.cjs` and `tailwind.config.cjs`).

If you add new HTML classes, run:

```bash
npm run build
```

to ensure purging works correctly.

---

## 🧱 Running the Angular App

```bash
npm start
```

or

```bash
ng serve
```

Then open your browser at **[http://localhost:4200](http://localhost:4200)**.

---

## 📘 Running Storybook

Storybook is integrated for UI component testing.

```bash
npm run storybook
```

Then visit **[http://localhost:6006](http://localhost:6006)**.

To build Storybook for deployment:

```bash
npm run build-storybook
```

Output will be in `.storybook-static/`.

---

## 🧰 Common Commands

| Command                   | Description                 |
| ------------------------- | --------------------------- |
| `npm start`               | Run Angular dev server      |
| `npm run build`           | Build app for production    |
| `npm run lint`            | Lint code                   |
| `npm run test`            | Run unit tests              |
| `npm run storybook`       | Launch Storybook            |
| `npm run build-storybook` | Build Storybook static site |

---

## 🔐 Authentication Flow

- Login via the `LoginFormComponent`
- The `AuthService` sends credentials to `/api/auth/token/`
- Stores `{ access, refresh }` in `localStorage`
- Exposes `isAuthenticated` getter for guards + templates
- Guards redirect unauthenticated users to `/auth`

---

## 🛍️ Product Features

- Fetches products via `/api/products/`
- Displays table with Material UI + sorting
- Uses `@defer` and `@loading` for lazy-rendered UX
- Product detail view fetches `/api/products/:id/rating/`
- RxJS observables manage state and async flow

---

## 🧱 Storybook Example

Example: `login-form.stories.ts`

```ts
import { Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { LoginFormComponent } from './login-form.component';

const meta: Meta<LoginFormComponent> = {
  title: 'Auth/Login Form',
  component: LoginFormComponent,
  decorators: [
    moduleMetadata({
      imports: [LoginFormComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<LoginFormComponent>;

export const Default: Story = {
  args: {},
};
```

Run `npm run storybook` to preview it.

---

## 🧭 Routing Rules

- `/auth` → Login page (if not authenticated)
- `/products` → Product list
- `/products/:id` → Product details + rating
- AuthGuard prevents navigation when not logged in

---

## 🧩 Technologies Used

| Tech                 | Purpose               |
| -------------------- | --------------------- |
| **Angular 20**       | Core framework        |
| **Angular Material** | UI components         |
| **Tailwind CSS**     | Utility-first styling |
| **RxJS**             | State management      |
| **Storybook 7+**     | UI documentation      |
