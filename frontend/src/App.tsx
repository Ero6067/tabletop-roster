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
import {
  builderLoader,
  charactersLoader,
  crisisLoader,
  homeLoader,
  starcraftLoader,
  tacticsLoader,
} from "./data";

// Each screen is its own chunk, fetched alongside its route's data, so a StarCraft page never
// downloads the Crisis Protocol screens (or the List Builder) and the other way round.
const screen =
  (load: () => Promise<{ default: () => ReactNode }>) => () =>
    load().then((m) => ({ Component: m.default }));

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

// Shown while the first page's data and screen load.
const Loading = () => (
  <Shell>
    <div className="loading">Assembling the roster…</div>
  </Shell>
);

// Shown when something goes wrong outside any game's pages.
const LoadError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <Shell>
      <div className="container">
        <div className="empty-state panel" style={{ marginTop: "2rem" }}>
          <h2>Signal lost</h2>
          <p>Something went wrong loading this page. Try reloading it.</p>
        </div>
      </div>
    </Shell>
  );
};

// Shown in place of the home page when either game's collection can't be loaded.
const HomeError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load the collections. Is the backend running on port 5000?</p>
      </div>
    </div>
  );
};

// Shown in place of a Crisis Protocol page when the characters can't be loaded.
const CharactersError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load characters. Is the backend running on port 5000?</p>
      </div>
    </div>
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

// Shown in place of a StarCraft page when the StarCraft units can't be loaded.
const StarcraftError = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="container">
      <div className="empty-state panel" style={{ marginTop: "2rem" }}>
        <h2>Signal lost</h2>
        <p>Could not load the StarCraft data. Is the backend running?</p>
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
      hydrateFallbackElement: <Loading />,
      errorElement: <LoadError />,
      children: [
        {
          index: true,
          lazy: screen(() => import("./screens/GamesScreen")),
          loader: homeLoader,
          shouldRevalidate: () => false,
          errorElement: <HomeError />,
        },
        {
          path: "starcraft",
          lazy: screen(() => import("./screens/StarcraftScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft/unit/:id",
          lazy: screen(() => import("./screens/ScUnitScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        // Tactical and Faction Cards share a list screen and a card screen; each reads which kind
        // it's showing from the address.
        ...["starcraft/tactical", "starcraft/factions"].flatMap((path) => [
          {
            path,
            lazy: screen(() => import("./screens/ScCardsScreen")),
            loader: starcraftLoader,
            errorElement: <StarcraftError />,
          },
          {
            path: `${path}/:id`,
            lazy: screen(() => import("./screens/ScCardScreen")),
            loader: starcraftLoader,
            errorElement: <StarcraftError />,
          },
        ]),
        {
          path: "starcraft/builder",
          lazy: screen(() => import("./screens/ScBuilderScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft/scenarios",
          lazy: screen(() => import("./screens/ScenariosScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft/scenarios/mission/:id",
          lazy: screen(() => import("./screens/ScMissionScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        {
          path: "starcraft/scenarios/deployment/:id",
          lazy: screen(() => import("./screens/ScDeploymentScreen")),
          loader: starcraftLoader,
          errorElement: <StarcraftError />,
        },
        ...OLD_MCP_PATHS.map((path) => ({ path, element: <MovedToMcp /> })),
        {
          // Every Crisis Protocol page needs the character list, so it's loaded once, here, and only
          // for these pages.
          id: "mcp",
          path: "mcp",
          loader: charactersLoader,
          // The list never changes while the app is open, so don't reload it on every navigation.
          shouldRevalidate: () => false,
          errorElement: <CharactersError />,
          children: [
            { index: true, lazy: screen(() => import("./screens/HomeScreen")) },
            { path: "character/:id", lazy: screen(() => import("./screens/CharacterScreen")) },
            {
              path: "tactics",
              lazy: screen(() => import("./screens/TacticsScreen")),
              loader: tacticsLoader,
              errorElement: <TacticsError />,
            },
            {
              path: "tactics/:id",
              lazy: screen(() => import("./screens/TacticScreen")),
              loader: tacticsLoader,
              errorElement: <TacticsError />,
            },
            {
              path: "crisis",
              lazy: screen(() => import("./screens/CrisisCardsScreen")),
              loader: crisisLoader,
              errorElement: <CrisisError />,
            },
            {
              path: "builder",
              lazy: screen(() => import("./screens/BuilderScreen")),
              loader: builderLoader,
              errorElement: <CrisisError />,
            },
            {
              path: "crisis/:id",
              lazy: screen(() => import("./screens/CrisisScreen")),
              loader: crisisLoader,
              errorElement: <CrisisError />,
            },
          ],
        },
      ],
    },
  ],
  {
    // "/tabletop-roster/" on GitHub Pages, "/" in development.
    basename: import.meta.env.BASE_URL,
  },
);

const App = () => <RouterProvider router={router} />;

export default App;
