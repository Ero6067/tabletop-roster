import { useLayoutEffect, type ReactNode } from "react";
import {
  Navigate,
  Outlet,
  ScrollRestoration,
  createBrowserRouter,
  useLocation,
  useRouteError,
} from "react-router";
import { RouterProvider } from "react-router/dom";
import Header from "./components/Header";
import { gameAt } from "./games";
import Footer from "./components/Footer";
import HomeScreen from "./screens/HomeScreen";
import CharacterScreen from "./screens/CharacterScreen";
import TacticsScreen from "./screens/TacticsScreen";
import TacticScreen from "./screens/TacticScreen";
import CrisisCardsScreen from "./screens/CrisisCardsScreen";
import CrisisScreen from "./screens/CrisisScreen";
import BuilderScreen from "./screens/BuilderScreen";
import GamesScreen from "./screens/GamesScreen";
import StarcraftScreen from "./screens/StarcraftScreen";
import ScUnitScreen from "./screens/ScUnitScreen";
import {
  builderLoader,
  charactersLoader,
  crisisLoader,
  starcraftLoader,
  tacticsLoader,
} from "./data";

// Header and footer around every page. It also puts the current game on <html data-game="…">,
// which switches the page to that game's colours, fonts and texture (see index.css).
const Shell = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const game = gameAt(pathname)?.id ?? "home";
  useLayoutEffect(() => {
    document.documentElement.dataset.game = game;
  }, [game]);
  return (
    <>
      <Header />
      <main className="py-3">{children}</main>
      <Footer />
    </>
  );
};

const Layout = () => (
  <Shell>
    <Outlet />
    {/* Back and forward return to the previous scroll position; new pages start at the top. */}
    <ScrollRestoration />
  </Shell>
);

// Shown while the character list loads for the first time.
const Loading = () => (
  <Shell>
    <div className="loading">Assembling the roster…</div>
  </Shell>
);

// Shown when the character list can't be loaded.
const LoadError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <Shell>
      <div className="container">
        <div className="empty-state panel" style={{ marginTop: "2rem" }}>
          <h2>Signal lost</h2>
          <p>Could not load characters. Is the backend running on port 5000?</p>
        </div>
      </div>
    </Shell>
  );
};

// Shown in place of the Team Tactics page when its cards can't be loaded.
const TacticsError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load the Team Tactic cards. Is the backend running?</p>
      </div>
    </div>
  );
};

// Shown in place of the Crisis Cards page when its cards can't be loaded.
const CrisisError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load the Crisis Cards. Is the backend running?</p>
      </div>
    </div>
  );
};

// Shown in place of a StarCraft page (or the home page) when the StarCraft units can't be loaded.
const StarcraftError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load the StarCraft units. Is the backend running?</p>
      </div>
    </div>
  );
};

// The Crisis Protocol pages moved under /mcp. Old links and bookmarks, like /character/storm,
// land here and are sent to the same page at its new address.
const MovedToMcp = () => {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`/mcp${pathname}${search}${hash}`} replace />;
};

const OLD_MCP_PATHS = [
  "character/:id",
  "tactics",
  "tactics/:id",
  "crisis",
  "crisis/:id",
  "builder",
];

const router = createBrowserRouter(
  [
    {
      id: "root",
      path: "/",
      element: <Layout />,
      loader: charactersLoader,
      // The list never changes while the app is open, so don't reload it on every navigation.
      shouldRevalidate: () => false,
      hydrateFallbackElement: <Loading />,
      errorElement: <LoadError />,
      children: [
        {
          index: true,
          element: <GamesScreen />,
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft",
          element: <StarcraftScreen />,
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft/unit/:id",
          element: <ScUnitScreen />,
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        ...OLD_MCP_PATHS.map((path) => ({ path, element: <MovedToMcp /> })),
        { path: "mcp", element: <HomeScreen /> },
        { path: "mcp/character/:id", element: <CharacterScreen /> },
        {
          path: "mcp/tactics",
          element: <TacticsScreen />,
          loader: tacticsLoader,
          errorElement: <TacticsError />,
        },
        {
          path: "mcp/tactics/:id",
          element: <TacticScreen />,
          loader: tacticsLoader,
          errorElement: <TacticsError />,
        },
        {
          path: "mcp/crisis",
          element: <CrisisCardsScreen />,
          loader: crisisLoader,
          errorElement: <CrisisError />,
        },
        {
          path: "mcp/builder",
          element: <BuilderScreen />,
          loader: builderLoader,
          errorElement: <CrisisError />,
        },
        {
          path: "mcp/crisis/:id",
          element: <CrisisScreen />,
          loader: crisisLoader,
          errorElement: <CrisisError />,
        },
      ],
    },
  ],
  {
    // "/crisis-protocol/" on GitHub Pages, "/" in development.
    basename: import.meta.env.BASE_URL,
  },
);

const App = () => <RouterProvider router={router} />;

export default App;
