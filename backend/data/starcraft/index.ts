// The StarCraft: The Miniatures Game data the API serves: the official StarCraft TMG Command Center
// data (source/command-center.json, saved from https://sc.starcraft-tmg.com) turned into units and
// cards by shared/starcraft.ts, with my owned and painted status from collection.ts. A variant card,
// like Raptor (Zergling), uses another unit's models, so it shares that unit's status.
//
// To update after Archon changes the data, save a new copy of source/command-center.json the
// same way, then run `npm run check`: the data checks list anything that no longer fits.
import source from "./source/command-center.json" with { type: "json" };
import {
  importStarcraft,
  type CommandCenterExport,
  type StarcraftData,
} from "../../../shared/starcraft.ts";
import collection from "./collection.ts";

const imported = importStarcraft(source as CommandCenterExport);

const starcraft: StarcraftData = {
  ...imported,
  units: imported.units.map((u) => {
    const mine = collection.find((c) => c.index === (u.variantOf ?? u.index));
    return mine ? { ...u, owned: mine.owned, painted: mine.painted } : u;
  }),
};

export default starcraft;
