export function calculateOption3Cost({
  energyStored,
  energyConsumedGrid,
  priceStandard,
  priceSurplus,
  surplusMax,
  percentageFromStored,
  priceViap = 0,
}) {
  const energyAfterDeductionkWh =
    energyStored * (1 - percentageFromStored / 100);
  const energyAfterConsumptionkWh =
    energyConsumedGrid - energyAfterDeductionkWh;
  const energySurpluskWh = Math.min(
    Math.max(energyAfterConsumptionkWh, -surplusMax),
    0
  );
  const energyStandardkWh = Math.max(energyAfterConsumptionkWh, 0);
  const energySurplusPrice = energySurpluskWh * priceSurplus;
  const energyStandardPrice = energyStandardkWh * priceStandard;

  // VIAP skaičiuojamas nuo viso patiekto kiekio, ne tik nuo likusio po tinklų dalies
  const viapPrice = energyStored * priceViap;

  const result = energyStandardPrice + energySurplusPrice + viapPrice;

  return {
    result,
    energyAfterDeductionkWh,
    energyAfterConsumptionkWh,
    energySurpluskWh,
    energyStandardkWh,
    energyStandardPrice,
    energySurplusPrice,
  };
}
