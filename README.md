# Doctor Tracker Frontend

Doctor Tracker is an administrative web application for managing doctors, patients, and their assignments. It provides authenticated access to operational records and dashboard summaries, with search, filtering, and pagination for day-to-day clinic administration.

This README documents the frontend package. The application uses a separate Express REST API and does not connect to MongoDB directly.

## Features

- **Authentication and protected routes**
  - Sign in with an administrator account and sign out.
  - Access and refresh tokens are stored in `HttpOnly` cookies. Cookies use `SameSite=Lax`, and the `secure` flag is enabled in production.
  - The Next.js proxy uses the presence of the access-token cookie to redirect between the login and dashboard routes. The backend remains responsible for validating authentication.
- **Dashboard**
  - Displays dashboard statistics, doctor assignment counts, and patient totals over time.
  - Includes a responsive daily patient registration chart and a table representation of the chart data.
- **Doctor management**
  - Create, view, edit, and delete doctor records.
  - Search and filter by specialty, active/availability status, and date range.
  - Paginate the doctor list and toggle a doctor's availability.
  - Capture schedules using reusable weekday and 12-hour AM/PM controls.
- **Patient management**
  - Create, view, edit, and delete patient records.
  - Search and filter by doctor, gender, condition, and date range.
  - Paginate the patient list. Doctor names are displayed while doctor IDs are submitted to the API.
- **Doctor-specific patient management**
  - View the patients associated with a doctor and remove a patient from that doctor's list.
- **Profile**
  - View the authenticated user's profile from the backend.
- **Responsive interface**
  - Provides responsive dashboard navigation, including a mobile navigation drawer, and reusable UI components for forms and tables.
- **Validation and feedback**
  - Uses Zod schemas with React Hook Form for login, doctor, and patient forms.
  - Displays action feedback and API errors in the UI.

## Technology Stack

Versions below reflect the declarations in `package.json` (ranges are shown where the package uses a caret range).

| Area | Technologies |
| --- | --- |
| Framework | Next.js `16.5.3` App Router |
| UI runtime | React and React DOM `19.3.1` |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS `4.3.3`, `tw-animate-css`; Geist and Manrope via `next/font` |
| UI components | Base UI React `^1.10.0`, shadcn tooling `^4.24.1`, class-variance-authority `^0.7.1`, `cn` `^0.5.2` |
| Data fetching and caching | TanStack Query `^5.108.9` |
| Client-side state | React state for local UI and filter state; TanStack Query for remote/server state |
| Forms and validation | React Hook Form `^7.94.0`, `@hookform/resolvers` `^7.0.26`, Zod `^4.6.7` |
| HTTP client | Axios `^1.22.0` |
| Charts and feedback | Recharts `^3.0.0`, Sonner `^2.0.8` |
| Icons and token utilities | Lucide React `^1.96.0`, `jsonwebtoken` `^9.0.3` |
| Development tooling | ESLint `^10`, `eslint-config-next` `16.5.3`, TypeScript, Tailwind Turbopack integration `4.3.3` |

The standalone backend uses Express `5.3.0`, Mongoose `9.13.6`, and MongoDB. Those backend dependencies are not part of this frontend package.

## Project Architecture

### Directory structure

The following tree lists the application structure and representative source files. All paths are relative to the frontend project root.

```text
frontend/
├── app/
│   ├── (auth)/
│   │   └── login/page.tsx
│   ├── (dashboard)/
│   │   ├── doctors/
│   │   │   ├── [doctorId]/page.tsx
│   │   │   ├── [doctorId]/edit/page.tsx
│   │   │   ├── create/page.tsx
│   │   │   └── page.tsx
│   │   ├── patients/
│   │   │   ├── [patientId]/page.tsx
│   │   │   ├── [patientId]/edit/page.tsx
│   │   │   ├── create/page.tsx
│   │   │   └── page.tsx
│   │   ├── profile/page.tsx
│   │   ├── settings/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── favicon.ico
├── components/
│   ├── dashboard/       # Dashboard shell, navigation, header, and logout
│   ├── forms/           # Reusable input and weekday/time controls
│   └── ui/              # Reusable buttons, inputs, selects, tables, pagination
├── lib/
│   ├── axios/httpClient.ts
│   ├── cookieUtils.ts
│   ├── jwt.utils.ts
│   ├── token.utils.ts
│   └── utils.ts
├── public/              # Static SVG assets
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── doctor/
│   │   ├── patient/
│   │   └── profile/
│   ├── providers/QueryProvider.tsx
│   ├── services/        # API services and server actions
│   ├── types/           # Shared API and domain types
│   └── zod/             # Zod validation schemas
├── proxy.ts
├── next.config.ts
├── components.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── eslint.config.mjs
```

### Folder responsibilities

- **`app/`** defines App Router routes and layouts. `(auth)` and `(dashboard)` are route groups and do not appear in the public URL. The settings page redirects to `/profile`.
- **`src/modules/`** contains feature-oriented UI for authentication, dashboard, doctors, patients, and profile.
- **`components/`** contains shared dashboard layout, form, and UI components used across modules.
- **`src/services/`** contains API service functions and server actions for authentication, dashboard data, doctors, and patients.
- **`src/providers/`** configures the TanStack Query provider.
- **`src/types/`** contains shared API and domain types.
- **`src/zod/`** contains Zod schemas used to validate form data.
- **`lib/`** contains the shared Axios client and cookie, token, and general utility functions.

There is no dedicated `hooks/` directory; feature-specific hooks and query logic are colocated with their modules.

## System Architecture & Data Flow

The browser renders the Next.js application. Server components and server actions use the shared Axios client to call the standalone Express API. The client-side TanStack Query cache manages fetched data and mutation updates. The Express backend handles API authentication and persistence through Mongoose; the frontend never accesses MongoDB directly.

```mermaid
flowchart LR
    Browser["Browser / React UI"] --> Next["Next.js App Router"]
    Next --> Proxy["proxy.ts<br/>checks access-token cookie presence"]
    Proxy --> Routes["Dashboard routes and modules"]
    Routes --> Query["TanStack Query<br/>queries, mutations, hydration"]
    Query --> Server["Next.js server components / server actions"]
    Server --> Client["Axios httpClient<br/>API URL and cookie forwarding"]
    Client --> API["Standalone Express REST API"]
    API --> Auth["Backend authentication and API handlers"]
    Auth --> Models["Mongoose models"]
    Models --> Mongo[("MongoDB")]
```

The proxy check is a routing convenience, not token verification. Protected API access is enforced by the backend.

## Installation and Setup

### Prerequisites

- Node.js `20.9.0` or newer (required by the installed Next.js version).
- npm.
- The standalone Doctor Tracker backend configured and running.
- A MongoDB instance reachable by the backend.

### 1. Get the frontend source

The frontend Git URL is not recorded in the project files inspected. Replace the owner and repository placeholders with the URL supplied by the project owner:

```bash
git clone "https://github.com/OWNER/FRONTEND_REPOSITORY.git"
cd FRONTEND_REPOSITORY
```

Run the following commands from the directory containing the frontend `package.json`.

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the frontend API URL

Create `.env.local` in the frontend project root. The frontend reads `NEXT_PUBLIC_API_BASE_URL`; it has no configured fallback.

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
```

This example matches the local backend API documented by the companion repository. Replace it when the backend runs at another address. `NODE_ENV` is supplied by Next.js and is used to enable secure auth cookies in production.

For Vercel deployments, also add `NEXT_PUBLIC_API_BASE_URL` in the project's **Settings → Environment Variables** for each environment you deploy, then rebuild. Next.js embeds `NEXT_PUBLIC_` values during `next build`; a local `.env` file is not available to the Vercel build unless the variable is configured there.

This is an `.env.example` template for reference; this documentation change does not add a separate `.env.example` file. Do not put backend credentials or MongoDB connection strings in the frontend environment file.

### 4. Configure and start the backend

The backend is a separate project. Configure its required `MONGODB_URI`, then start it using the instructions in the [backend repository](https://github.com/J-sense/doctor-tracker-backend). The current backend server listens on `http://localhost:5000` and mounts its API at `/api/v1`.

### 5. Run the frontend

Development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build and server:

```bash
npm run build
npm run start
```

Lint the project:

```bash
npm run lint
```

The frontend package does not currently define a test script.

## API Integration

### Base URL and HTTP client

`NEXT_PUBLIC_API_BASE_URL` supplies the API base URL, for example `http://localhost:5000/api/v1`. The shared server-side Axios client in `lib/axios/httpClient.ts`:

- Requires the base URL to be configured.
- Sets JSON request headers and a 30-second timeout.
- Forwards the current request cookies to the backend in the `Cookie` header.
- Supports GET, POST, PUT, PATCH, and DELETE requests.

### Authentication

The login flow calls `POST /auth/login`. The frontend stores the returned access and refresh tokens as `HttpOnly` cookies, with `SameSite=Lax`; cookies are marked `secure` in production. The `proxy.ts` route guard checks whether the access-token cookie exists but does not validate its signature or expiry. The backend performs authoritative authentication. The profile page calls `GET /auth/me`. Logout calls `POST /auth/logout`, clears the local token cookies, clears the TanStack Query cache, and returns the user to `/login`.

### Service organization and endpoints

Feature API calls are organized in `src/services/`. Read operations are implemented in the feature service files; create, update, and delete operations use server actions where applicable.

| Feature | Method and endpoint |
| --- | --- |
| Authentication | `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` |
| Dashboard | `GET /dashboard/stats`, `GET /dashboard/patient-date-stats` |
| Doctors | `GET /doctors`, `GET /doctors/:id`, `POST /doctors`, `PATCH /doctors/:id`, `DELETE /doctors/:id` |
| Doctor's patients | `GET /doctors/:id/patients`, `DELETE /doctors/:id/patients/:patientId` |
| Patients | `GET /patient`, `GET /patient/:id`, `POST /patient`, `PATCH /patient/:id`, `DELETE /patient/:id` |

### TanStack Query behavior

`src/providers/QueryProvider.tsx` creates a QueryClient per server render and reuses a client-side instance in the browser. Its default query `staleTime` is 60 seconds; individual queries may override it. Pages prefetch selected data on the server and hydrate it for client components. Query keys include the relevant entity, filters, or IDs. Mutations invalidate related list, detail, or doctor-patient queries so those views can refresh.

Doctor and patient search, filters, and pagination are held in component state and sent to the backend as query parameters. They are not persisted in the URL. Loading and error states are handled in the feature UI, and mutation results are surfaced to the user.

## Technical Decisions

### 1. TanStack Query for server state

The application uses TanStack Query for remote data rather than treating API results as ordinary local component state. Query keys distinguish records and filtered list requests; server-prefetched results can be hydrated into the client cache. The provider sets a 60-second default freshness window, with feature queries able to choose a different value. Mutations invalidate the affected queries so doctor, patient, and assignment views can reload from the backend after changes. Search, filters, and pagination remain in local UI state and form part of the requests that identify list data.

### 2. Feature modules with separated API, validation, and shared UI

Route files in `app/` compose pages, `src/modules/` owns feature UI, `src/services/` owns API operations and server actions, and `src/zod/` owns form schemas. Shared controls and layout components live under `components/`, while common HTTP and token/cookie utilities live under `lib/`. This matches the current feature boundaries: doctor and patient forms can share inputs and validation patterns without putting API details in the page layout, and changes to a feature can generally be made within its module and service files.

## Screenshots / Visual Evidence

No screenshots are currently included in the frontend repository. Capture the actual application screens, save them under the suggested `docs/screenshots/` directory, and replace each code placeholder below with the corresponding Markdown image when available.

| Screen to capture | Suggested file | Markdown image placeholder |
| --- | --- | --- |
| Dashboard (desktop) | `docs/screenshots/dashboard-desktop.png` | `![Dashboard desktop](./docs/screenshots/dashboard-desktop.png)` |
| Dashboard (mobile) | `docs/screenshots/dashboard-mobile.png` | `![Dashboard mobile](./docs/screenshots/dashboard-mobile.png)` |
| Doctors page | `docs/screenshots/doctors.png` | `![Doctors page](./docs/screenshots/doctors.png)` |
| Patients page | `docs/screenshots/patients.png` | `![Patients page](./docs/screenshots/patients.png)` |
| Doctor details and patients | `docs/screenshots/doctor-details.png` | `![Doctor details](./docs/screenshots/doctor-details.png)` |
| Create/edit doctor forms | `docs/screenshots/doctor-forms.png` | `![Doctor forms](./docs/screenshots/doctor-forms.png)` |
| Create/edit patient forms | `docs/screenshots/patient-forms.png` | `![Patient forms](./docs/screenshots/patient-forms.png)` |

These are proposed paths only; the image files and `docs/screenshots/` directory do not exist yet.

## Related Repository

The standalone backend repository is available at [J-sense/doctor-tracker-backend](https://github.com/J-sense/doctor-tracker-backend).

## Future Improvements

- Add automated tests for authentication flows, CRUD actions, filtering, and pagination; no frontend test script is currently configured.
- Persist search, filters, and pagination in URL search parameters so list views can be shared or restored.
- Integrate a frontend token-refresh flow if required; the backend documents a refresh endpoint, but the frontend currently does not call it.
