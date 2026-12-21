// The StarCraft: The Miniatures Game data the API serves: the official StarCraft TMG Command Center
// data (source/command-center.json, saved from https://sc.starcraft-tmg.com) turned into units and
// cards by shared/starcraft.ts, plus the boxes Archon sells (boxes.ts), a photo of each unit from Archon's shop (photos.ts), with how many I own and have
// painted (collection.ts), and which variant cards I built their models as. Each unit's owned and
// painted models are counted from those boxes. The Mission and Deployment cards (scenarios.ts) are
// typed in from Archon's print-and-play card sheets.
//
// To update after Archon changes the data, save a new copy of source/command-center.json the
// same way, then run `npm run check`: the data checks list anything that no longer fits.
import source from "./source/command-center.json" with { type: "json" };
import {
  importStarcraft,
  withBoxes,
  type CommandCenterExport,
  type StarcraftData,
} from "../../../shared/starcraft.ts";
import boxes from "./boxes.ts";
import photos from "./photos.ts";
import collection from "./collection.ts";
import { deployments, missions } from "./scenarios.ts";

const collected = withBoxes(
  importStarcraft(source as CommandCenterExport),
  boxes.map((b) => {
    const mine = collection.find((c) => c.box === b.index);
    return {
      ...b,
      owned: mine?.owned ?? 0,
      painted: mine?.painted ?? 0,
      preordered: mine?.preordered ?? 0,
      built: mine?.built ?? {},
    };
  }),
);

const starcraft: StarcraftData = {
  ...collected,
  // Each unit's photo (photos.ts); a variant card uses its base unit's.
  units: collected.units.map((u) => {
    const photo = photos[u.variantOf ?? u.index];
    return photo ? { ...u, photo } : u;
  }),
  // The Mission and Deployment cards aren't in the Command Center data: see scenarios.ts.
  missions,
  deployments,
};

export default starcraft;
