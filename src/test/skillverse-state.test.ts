import { describe, expect, it } from "vitest";

import { parseDemoProfile, readSavedIds, toggleSavedId, writeSavedIds } from "@/lib/skillverse-state";

describe("SKILLVERSE local demo state", () => {
  it("rejects malformed or empty demo profiles", () => {
    expect(parseDemoProfile("not-json")).toBeNull();
    expect(parseDemoProfile(JSON.stringify({ displayName: "   " }))).toBeNull();
  });

  it("keeps demo profiles limited to a non-empty display name", () => {
    expect(parseDemoProfile(JSON.stringify({ displayName: "  Krishana  ", extra: "ignored" }))).toEqual({
      displayName: "Krishana",
    });
  });

  it("toggles a saved opportunity without mutating the prior list", () => {
    const currentIds = ["design-sprint"];

    expect(toggleSavedId(currentIds, "founder-fellowship")).toEqual([
      "design-sprint",
      "founder-fellowship",
    ]);
    expect(toggleSavedId(currentIds, "design-sprint")).toEqual([]);
    expect(currentIds).toEqual(["design-sprint"]);
  });

  it("persists only arrays of string ids for saved demo items", () => {
    window.localStorage.clear();

    expect(writeSavedIds(["design-sprint"])).toBe(true);
    expect(readSavedIds()).toEqual(["design-sprint"]);

    window.localStorage.setItem("skillverse.demo.saved.v1", JSON.stringify(["ok", 2]));
    expect(readSavedIds()).toEqual([]);
  });
});