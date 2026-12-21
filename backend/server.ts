import express from "express";
import dotenv from "dotenv";
import characters from "./data/characters.ts";
import tactics from "./data/tactics.ts";
import crisisCards from "./data/crisis.ts";
import starcraft from "./data/starcraft/index.ts";

// quiet: dotenv 17+ logs a line on every start; keep the console clean.
dotenv.config({ quiet: true });

const app = express();

app.get("/", (_req, res) => {
  res.send("API is running...");
});

app.get("/api/characters", (_req, res) => {
  res.json(characters);
});

app.get("/api/characters/:id", (req, res) => {
  const character = characters.find((c) => c.index === req.params.id);
  if (!character) {
    res
      .status(404)
      .json({ message: `No character has the id "${req.params.id}"` });
    return;
  }
  res.json(character);
});

app.get("/api/tactics", (_req, res) => {
  res.json(tactics);
});

app.get("/api/crisis", (_req, res) => {
  res.json(crisisCards);
});

// StarCraft: The Miniatures Game: every unit and card, with the data version.
app.get("/api/starcraft", (_req, res) => {
  res.json(starcraft);
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV ?? "development"} mode on port ${PORT}`,
  );
});
