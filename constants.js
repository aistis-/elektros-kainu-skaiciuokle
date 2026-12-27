// Visos kainos su PVM, buitiniams vartotojams, žemoji įtampa

// Standartinė kaina (€/kWh): https://ignitis.lt/elektra-namams
// Visuomeninis tiekimas, planas „Standartinis“, viena laiko zona, galioja 2027-01-01 – 2027-06-30
export const priceStandardConst = 0.295;

// 2027 m. atsiskaitymo tarifai iš https://www.eso.lt/namams/elektra/tarifu-planai-kainos-atsiskaitymas/gaminanciu-vartotoju-atsiskaitymo-budai-2027-metais/5221
// VERT 2026-11-30 nutarimas Nr. O3-1598

// Atsiskaitymas už atgautą energijos kiekį
// Mokama už patiektos į tinklą ir vėliau atgautos elektros energijos kilovatvalandę (kWh): 0,067 €/kWh be PVM
export const priceRetrievalConst = 0.08107;

// Atsiskaitymas už leistiną generuoti elektrinės galią
// Mokama už elektrinės leistiną generuoti galios kilovatą (kW): 4,92 €/kW/mėn. be PVM
export const priceForCapacityConst = 5.9532;

// Atsiskaitymas kilovatvalandėmis kiekiu pagal procentus
// Atsiskaitymas kilovatvalandėmis: nustatytas procentas nuo patiektos į tinklus energijos kiekio (kWh)
// paliekamas operatoriui už naudojimosi tinklais paslaugas. Klientas galės neatlygintinai atgauti nustatytą
// procentą nuo savo pagaminto ir patiekto į tinklą energijos kiekio.
// Pradžioje buvo paskelbta 46 %, bet VERT 2026 m. gruodį ištaisė skaičiavimo klaidą į 38 %
export const percentageFromStoredConst = 38;

// VIAP gaminantiems vartotojams nuo 2027-01-01 (€/kWh): 0,01005 €/kWh be PVM
// Mokama nuo viso į tinklą patiekto kiekio, nepriklausomai nuo atsiskaitymo būdo
// https://www.eso.lt/duk/viap-mokestis-gaminantiems-vartotojams-304
export const priceViapConst = 0.0121605;

// Kompensacija už per kaupimo laikotarpį neatgautą energiją (€/kWh)
// Atsargi prielaida: 0. Tikroji 2026-04-01 – 2028-03-31 laikotarpio kaina paaiškės tik jam pasibaigus.
// Orientyras: už 2024-04-01 – 2026-03-31 laikotarpį ESO (garantinis tiekimas) mokėjo 0,0537 €/kWh
export const priceSurplusConst = 0;

// Maksimalus kompensuojamas energijos perteklius (kWh), tuščia reikšmė – be ribos
// Garantinio tiekimo klientams ESO kompensuoja ne daugiau kaip 5 % patiektos energijos
export const surplusMaxConst = "";
