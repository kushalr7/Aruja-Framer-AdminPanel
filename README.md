
# 🚛 ADMIN Frontend

Frontend application for **ADMIN Management System**.  
Built using **React + TypeScript + Redux Toolkit**, with role-based login system and scalable folder structure.

---

## 🧱 Tech Stack

- ⚛️ React 18 + TypeScript
- ⚡ Redux Toolkit (Slices & Store)
- 💅 Tailwind CSS (if configured)
- 🌐 Axios (for API calls)
- 🛠️ Vite (recommended) or Create React App
- 🧭 React Router DOM

---

## 📁 Project Structure

```
└── 📁src
    └── 📁components
        └── 📁common
            ├── badge.tsx
            ├── Button.tsx
            ├── Card.tsx
            ├── FilterSelect.tsx
            ├── Input.tsx
            ├── Label.tsx
            ├── Loader.tsx
            ├── Menu.tsx
            ├── NotificationBell.tsx
            ├── SearchableSelect.tsx
            ├── SearchInput.tsx
            ├── Select.tsx
            ├── Textarea.tsx
            ├── Toast.tsx
        └── 📁header
            ├── Header.tsx
        └── 📁layouts
            ├── AdminLayout.tsx
            ├── LoadingLayout.tsx
            ├── RoleBasedLayout.tsx
            ├── SuperAdminLayout.tsx
        └── 📁list
            └── 📁modal
                ├── ConfirmationModal.tsx
                ├── EditModal.tsx
                ├── index.ts
                ├── ViewModal.tsx
            └── 📁table
                ├── DataTable.tsx
                ├── Pagination.tsx
        └── 📁sidebar
            ├── LoadingSidebar.tsx
            ├── Sidebar.tsx
            ├── SuperAdminSidebar.tsx
        └── 📁test
            ├── FCIReport.tsx
        ├── ThemeToggle.tsx
        ├── TruckAnimation.tsx
    └── 📁features
        └── 📁admin
            ├── AdminDashboard.tsx
            ├── RegisterUserForm.tsx
            ├── UserList.tsx
        └── 📁auth
            └── 📁api
                ├── index.ts
            ├── AuthPage.tsx
            ├── ForgotPassword.tsx
            ├── SignupPage.tsx
        └── 📁superadmin
            ├── SuperAdminDashboard.tsx
        └── 📁vehicles
            └── 📁api
                ├── index.ts
            └── 📁components
                ├── EditVehicle.tsx
                ├── VehicleAddForm.tsx
                ├── VehicleTable.tsx
            └── 📁pages
                ├── AddVehicle.tsx
                ├── index.ts
                ├── VehicleList.tsx
            └── 📁utils
                ├── vehicleDocumentFields.ts
                ├── vehicleFormConfig.ts
            ├── index.ts
            ├── types.ts
    └── 📁pages
        ├── Home.tsx
        ├── index.ts
        ├── NotFound.tsx
        ├── Profile.tsx
        ├── Settings.tsx
        ├── Unauthorized.tsx
    └── 📁routes
        └── 📁config
            ├── Admin.tsx
            ├── LoadingManager.tsx
            ├── Public.tsx
            ├── SuperAdmin.tsx
        └── 📁utils
            ├── ProtectedRoute.tsx
            ├── RequireRole.tsx
            ├── ScrollToTop.tsx
        ├── index.tsx
    └── 📁services
        └── 📁api
            ├── apiConfigMain.ts
            ├── apiUtils.ts
            ├── index.ts
            ├── types.ts
    └── 📁store
        └── 📁hooks
            ├── index.ts
        └── 📁slices
            ├── authSlice.ts
            ├── themeSlice.ts
        ├── index.ts
    └── 📁utils
        ├── envUtils.ts
    ├── App.test.js
    ├── App.tsx
    ├── AppWrapper.tsx
    ├── index.css
    ├── index.tsx
    ├── logo.svg
    ├── reportWebVitals.ts
    └── setupTests.ts
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
````

### 2. Set up `.env` file

```env
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Start development server

```bash
npm run dev
```

---

## 🔐 Auth System

Your auth logic is under:

* `features/auth/authAPI.ts` – Axios-based login/register calls
* `store/slices/authSlice.ts` – Stores user/token in Redux
* `AuthPage.tsx` and `SignupPage.tsx` – UI pages for login/register

---

## 🔌 API Integration

All API calls are centralized under `services/` or `features/auth/`.

```ts
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
```

---

## 🧠 State Management (Redux Toolkit)

* Redux Store: `store/index.ts`
* Auth State: `authSlice.ts`
* Theme/Mode State: `themeSlice.ts`
* Typed hooks: `store/hooks/useDispatch` / `useSelector`

---

## 🧪 Testing

* Unit tests setup: `setupTests.ts`
* Example test file: `App.test.js`

Run tests:

```bash
npm test
```

---

## 📌 To Do (Custom Modules Coming)

* [ ] Dashboard with summary cards
* [ ] Vehicles page
* [ ] Trips listing
* [ ] Load/Unload logs
* [ ] Role-based sidebar/menu
* [ ] PDF/Excel export

---

## 🧠 Suggested Roles

| Role               | UI Access                  |
| ------------------ | -------------------------- |
| superadmin         | All panels & settings      |
| admin              | Full trip & driver control |
| office\_manager    | Only record-related pages  |
| expense\_manager   | Cash entry screens         |
| loading\_manager   | Loading logs only          |
| unloading\_manager | Unloading logs only        |

---

## ✉️ Contact

**Team Niket Group**
📬 [support@niketgroup.in](mailto:support@niketgroup.in)
💻 Smart IoT & Transport Software Solutions

---

## 📄 License

MIT © 2025 — For ADMIN
