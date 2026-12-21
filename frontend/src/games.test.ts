// Tests for the games list (src/games.ts), which the header uses to pick its tabs.
import { describe, it, expect } from "vitest";
import { GAMES, gameAt } from "./games";

describe("gameAt", () => {
  it("finds the game a page belongs to", () => {
    expect(gameAt("/mcp")?.id).toBe("mcp");
    expect(gameAt("/mcp/character/storm")?.id).toBe("mcp");
    expect(gameAt("/starcraft")?.id).toBe("starcraft");
  });

  it("is empty on the home page and doesn't match a lookalike path", () => {
    expect(gameAt("/")).toBeUndefined();
    expect(gameAt("/mcpx")).toBeUndefined();
  });

  it("gives every game a unique id and path", () => {
    expect(new Set(GAMES.map((g) => g.id)).size).toBe(GAMES.length);
    expect(new Set(GAMES.map((g) => g.path)).size).toBe(GAMES.length);
  });
});
