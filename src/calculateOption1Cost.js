export function calculateOption1Cost({
  energyStored,
  energyConsumedGrid,
  priceStandard,
  priceSurplus,
  surplusMax,
  priceRetrieval,
  priceViap = 0,
}) {
  const energyReducedkWh = Math.min(energyStored, energyConsumedGrid);
  const energyAfterConsumptionkWh = energyConsumedGrid - energyStored;
  const energyStandardkWh = Math.max(energyAfterConsumptionkWh, 0);
  const energySurpluskWh = Math.min(
    Math.max(energyAfterConsumptionkWh, -surplusMax),
    0
  );

  const energyReducedPrice = energyReducedkWh * priceRetrieval;
  const energyStandardPrice = energyStandardkWh * priceStandard;
  const energySurplusPrice = energySurpluskWh * priceSurplus;

  const viapPrice = energyStored * priceViap;

  const result =
    energyReducedPrice + energyStandardPrice + energySurplusPrice + viapPrice;

  return {
    result,
    energyReducedkWh,
    energyStandardkWh,
    energySurpluskWh,
    energyReducedPrice,
    energyStandardPrice,
    energySurplusPrice,
  };
}
