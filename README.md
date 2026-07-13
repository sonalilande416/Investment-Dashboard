# 3D Bharat Investor Dashboard

A Next.js frontend-only investor and corporate deal dashboard built from the 3D Bharat assignment brief. The app simulates backend behavior with local data, async services, Redux Toolkit state, charting, recommendations, and persisted investor interests.

## Features

- 84 mock deal records and 18 mock investor records in local data files.
- Simulated API service layer with 300-800ms delay, filtering, sorting, pagination, and detail loading.
- Investor overview with summary cards, investment growth, industry distribution, and risk vs ROI charts.
- Deal explorer with debounced search, ROI/risk/industry/budget filters, sorting, pagination, empty states, and loading states.
- Deal details with company info, financial metrics, ROI projections, risk analysis, and interactive tabs.
- Frontend recommendation engine scored by risk fit, industry fit, budget compatibility, and ROI attractiveness.
- My Investments section with localStorage persistence.
- Corporate dashboard with funding, investor count, conversion analytics, and trend charts.
- Dark mode toggle, responsive layout, micro-interactions, lazy-loaded dashboard sections, and memoized scoring.

## Architecture

```text
src/
  app/              Next.js App Router entry points
  components/       Reusable UI and dashboard feature components
  data/             Mock deals, investors, and chart trend data
  hooks/            Reusable hooks such as debounced input
  services/         Promise-based API simulation layer
  store/            Redux Toolkit slices and store configuration
  utils/            Formatting, chart transforms, recommendation scoring
```

Business logic lives in services, store slices, hooks, and utilities. Components focus on rendering and user interaction.

## Data Flow

1. Next renders the client dashboard from `src/app/page.jsx`.
2. `App.jsx` dispatches `loadDashboard`.
3. Redux thunks call `dealService` and `investorService`.
4. Services simulate network latency and return local mock data.
5. Components read cached Redux state with selectors.
6. Deal explorer filter changes dispatch `setFilter`; the debounced search hook limits repeated loads.
7. Interest toggles update Redux and persist IDs in `localStorage`.

## Optimization Notes

- Recommendation ranking uses `useMemo`.
- Search is debounced before hitting the service layer.
- Deal details and corporate dashboard are lazy loaded.
- Lists use paginated service responses to avoid rendering the full dataset.
- Derived chart datasets are computed from local data and rendered through Recharts.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
```

Both commands pass in this workspace.
