import { expect, test } from "vitest";
import { calculateOption1Cost } from "../calculateOption1Cost.js";
import { calculateOption2Cost } from "../calculateOption2Cost.js";
import { calculateOption3Cost } from "../calculateOption3Cost.js";

// ESO pavyzdys: 500 kWh į tinklą × 0,0121605 €/kWh = 6,08 €
test.each([
  ["1", calculateOption1Cost, 10],
  ["2", calculateOption2Cost, 10],
  ["2 (0 kW)", calculateOption2Cost, 0],
  ["3", calculateOption3Cost, 10],
])(
  "option %s adds VIAP on all energy fed into the grid",
  (_, calculate, solarCapacity) => {
    const params = {
      energyStored: 500,
      energyConsumedGrid: 200,
      priceStandard: 0.295,
      priceSurplus: 0.05,
      surplusMax: 500,
      priceRetrieval: 0.08107,
      priceForCapacity: 5.9532,
      percentageFromStored: 38,
      monthsInYear: 12,
      solarCapacity,
    };

    const viap =
      calculate({ ...params, priceViap: 0.0121605 }).result -
      calculate(params).result;

    expect(viap).toBeCloseTo(6.08, 2);
  }
);
