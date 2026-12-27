import { describe, expect, test } from "vitest";
import { buildUrlSearch, parseUrlState } from "../urlState.js";

describe("parseUrlState", () => {
  const defaults = {
    energyStored: 5000,
    solarCapacity: 10,
    priceStandard: 0.235,
  };

  test("should return defaults when search is empty", () => {
    const state = parseUrlState({ search: "", defaults });

    expect(state).toEqual(defaults);
  });

  test("should read values from search", () => {
    const state = parseUrlState({
      search: "?energyStored=1000&solarCapacity=6&priceStandard=0.3",
      defaults,
    });

    expect(state).toEqual({
      energyStored: 1000,
      solarCapacity: 6,
      priceStandard: 0.3,
    });
  });

  test("should keep defaults for missing values", () => {
    const state = parseUrlState({ search: "?solarCapacity=6", defaults });

    expect(state).toEqual({ ...defaults, solarCapacity: 6 });
  });

  test("should keep defaults for values that are not numbers", () => {
    const state = parseUrlState({
      search: "?energyStored=&solarCapacity=abc",
      defaults,
    });

    expect(state).toEqual(defaults);
  });

  test("should keep defaults for negative values", () => {
    const state = parseUrlState({ search: "?energyStored=-500", defaults });

    expect(state).toEqual(defaults);
  });

  test("should ignore unknown values", () => {
    const state = parseUrlState({ search: "?unknown=1", defaults });

    expect(state).toEqual(defaults);
  });
});

describe("buildUrlSearch", () => {
  const defaults = {
    energyStored: 5000,
    solarCapacity: 10,
    priceStandard: 0.235,
  };

  test("should return empty search when values match defaults", () => {
    const search = buildUrlSearch({ state: { ...defaults }, defaults });

    expect(search).toBe("");
  });

  test("should only include values that differ from defaults", () => {
    const search = buildUrlSearch({
      state: { ...defaults, solarCapacity: 6 },
      defaults,
    });

    expect(search).toBe("?solarCapacity=6");
  });

  test("should include all changed values", () => {
    const search = buildUrlSearch({
      state: { energyStored: 1000, solarCapacity: 6, priceStandard: 0.3 },
      defaults,
    });

    expect(search).toBe("?energyStored=1000&solarCapacity=6&priceStandard=0.3");
  });

  test("should support a default that is an empty field", () => {
    const noLimit = { surplusMax: "" };

    expect(buildUrlSearch({ state: noLimit, defaults: noLimit })).toBe("");
    expect(parseUrlState({ search: "", defaults: noLimit })).toEqual(noLimit);

    const search = buildUrlSearch({
      state: { surplusMax: 0 },
      defaults: noLimit,
    });

    expect(search).toBe("?surplusMax=0");
    expect(parseUrlState({ search, defaults: noLimit })).toEqual({
      surplusMax: 0,
    });
  });

  test("should build search that parses back to the same state", () => {
    const state = { energyStored: 0, solarCapacity: 6, priceStandard: 0.3 };

    const search = buildUrlSearch({ state, defaults });

    expect(parseUrlState({ search, defaults })).toEqual(state);
  });
});
