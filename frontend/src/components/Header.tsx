import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { GAMES, gameAt } from "../games";

const Header = () => {
  const { pathname, search } = useLocation();
  const ref = useRef<HTMLElement>(null);

  // Share the header's real height (it grows when the nav wraps) as --header-h,
  // so the pinned roster toolbar always sits just below it.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () =>
      document.documentElement.style.setProperty(
        "--header-h",
        `${el.offsetHeight}px`,
      );
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Inside a game the nav shows that game's tabs; on the home page it lists the games.
  const game = gameAt(pathname);
  const collection =
    game && pathname === game.path
      ? new URLSearchParams(search).get("collection") || "all"
      : null;

  return (
    <header className="site-header" ref={ref}>
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="Tabletop Roster, all games">
          <span className="brand__badge">{game?.badge ?? "TT"}</span>
          <span className="brand__title">
            Tabletop <span>Roster</span>
          </span>
        </Link>

        <div className="site-header__actions">
          <nav className="main-nav" aria-label="Main">
            {game
              ? game.tabs.map((t) => (
                  <NavLink
                    key={t.label}
                    to={game.path + t.to}
                    end={!t.to || t.to.startsWith("?")}
                    // Roster tabs are the same page with a different collection filter.
                    className={
                      t.collection
                        ? () => (collection === t.collection ? "active" : "")
                        : undefined
                    }
                  >
                    <span>{t.label}</span>
                  </NavLink>
                ))
              : GAMES.map((g) => (
                  <NavLink key={g.id} to={g.path}>
                    <span>{g.shortName}</span>
                  </NavLink>
                ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
