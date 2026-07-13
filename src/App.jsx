import {
  createElement,
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BarChart3,
  Building2,
  LayoutDashboard,
  RefreshCw,
  Search,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { DashboardOverview } from "./components/DashboardOverview";
import { DealExplorer } from "./components/DealExplorer";
import { MyInvestments } from "./components/MyInvestments";
import { RecommendationPanel } from "./components/RecommendationPanel";
import { ThemeToggle } from "./components/ThemeToggle";
import { loadDashboard } from "./store/dashboardSlice";

const DealDetails = lazy(() => import("./components/DealDetails"));
const CorporateDashboard = lazy(
  () => import("./components/CorporateDashboard"),
);
const THEME_STORAGE_KEY = "bharat-theme";
const DEFAULT_THEME = "dark";

function getStoredTheme() {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  const savedMode = window.localStorage.getItem(THEME_STORAGE_KEY);
  return savedMode === "dark" || savedMode === "light"
    ? savedMode
    : DEFAULT_THEME;
}

function subscribeToThemeChanges(onStoreChange) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("bharat-theme-change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("bharat-theme-change", onStoreChange);
  };
}

function setStoredTheme(nextMode) {
  const mode =
    typeof nextMode === "function" ? nextMode(getStoredTheme()) : nextMode;

  document.documentElement.dataset.theme = mode;
  window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  window.dispatchEvent(new Event("bharat-theme-change"));
}

function App() {
  const dispatch = useDispatch();
  const dashboard = useSelector((state) => state.dashboard);
  const [activeView, setActiveView] = useState("investor");
  const mode = useSyncExternalStore(
    subscribeToThemeChanges,
    getStoredTheme,
    () => DEFAULT_THEME,
  );

  useEffect(() => {
    dispatch(loadDashboard());
  }, [dispatch]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const navItems = useMemo(
    () => [
      { id: "investor", label: "Investor", icon: LayoutDashboard },
      { id: "explorer", label: "Deals", icon: Search },
      { id: "interests", label: "Interests", icon: WalletCards },
      { id: "corporate", label: "Corporate", icon: Building2 },
    ],
    [],
  );

  const isLoading = dashboard.status === "loading";
  const hasError = dashboard.status === "failed";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"></div>
          <div>
            <strong> </strong>
            <span>Investor intelligence</span>
          </div>
        </div>
        <nav>
          {navItems.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              className={activeView === id ? "active" : ""}
              onClick={() => setActiveView(id)}
            >
              {createElement(icon, { size: 18 })}
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <span className="eyebrow">Private market intelligence</span>
            <h1>Investor and corporate deal room</h1>
          </div>
          <div className="topbar-actions">
            <button
              className="ghost-button"
              type="button"
              onClick={() => dispatch(loadDashboard())}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
            <ThemeToggle
              mode={mode}
              onToggle={() =>
                setStoredTheme((value) => (value === "dark" ? "light" : "dark"))
              }
            />
          </div>
        </header>

        {isLoading && (
          <div className="loading-band">Loading portfolio intelligence...</div>
        )}
        {hasError && <div className="error-band">{dashboard.error}</div>}

        {activeView === "investor" && (
          <>
            <DashboardOverview
              deals={dashboard.deals}
              investmentGrowth={dashboard.investmentGrowth}
            />
            <div className="two-column">
              <RecommendationPanel />
              <MyInvestments />
            </div>
          </>
        )}

        {activeView === "explorer" && (
          <div className="explorer-layout">
            <DealExplorer onSelect={() => setActiveView("explorer")} />
            <Suspense
              fallback={
                <section className="panel empty-state">
                  Loading details...
                </section>
              }
            >
              <DealDetails />
            </Suspense>
          </div>
        )}

        {activeView === "interests" && (
          <div className="two-column">
            <MyInvestments />
            <RecommendationPanel />
          </div>
        )}

        {activeView === "corporate" && (
          <Suspense
            fallback={
              <div className="loading-band">Loading corporate analytics...</div>
            }
          >
            <CorporateDashboard
              trend={dashboard.corporateTrend}
              investors={dashboard.investors}
            />
          </Suspense>
        )}
      </main>
    </div>
  );
}

export default App;
