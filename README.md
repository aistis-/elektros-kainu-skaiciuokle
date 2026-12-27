# Elektros kainų skaičiuoklė

[Atidaryti skaičiuoklę](https://aistis-.github.io/elektros-kainu-skaiciuokle/)

Skaičiuoklė padeda gaminantiems vartotojams palyginti ESO (Energijos skirstymo operatoriaus) atsiskaitymo būdus ir pasirinkti pigiausią. Įveskite metinius savo saulės elektrinės ir suvartojimo duomenis, o skaičiuoklė parodys kiekvieno būdo metinę kainą, savarankiškumą, energijos balansą ir kainų grafiką.

Tarifai atnaujinti **2027 metams**.

> Tai [recallfx/elektros-kainu-skaiciuokle](https://github.com/recallfx/elektros-kainu-skaiciuokle) projekto atšaka. Ačiū autoriui už pradinę skaičiuoklę.

## Kaip naudotis

1. Atidarykite [skaičiuoklę](https://aistis-.github.io/elektros-kainu-skaiciuokle/).
2. Įveskite metinius duomenis: tiesiogiai iš saulės suvartotą, į tinklą atiduotą ir iš tinklo suvartotą energiją (kWh) bei leistiną generuoti galią (kW).
3. Palyginkite variantų kainas. Pigiausias variantas nurodytas po rezultatais.
4. Jei jūsų tiekėjo kaina kitokia, pakeiskite ją nustatymuose (krumpliaračio piktograma).
5. Norėdami išsaugoti skaičiavimą ar juo pasidalinti, nukopijuokite puslapio adresą. Jame įrašomos visos pakeistos reikšmės, pvz., `?energyStored=6650&energyConsumedGrid=2150`. Nepakeisti tarifai neįrašomi, todėl atnaujinus skaičiuoklę senos nuorodos naudos naujus tarifus.

## 2027 metų tarifai

Kainos su PVM, buitiniams vartotojams, prijungtiems prie žemosios įtampos tinklo.

| Tarifas | 2025 m. | 2027 m. | Šaltinis |
|---|---|---|---|
| 1 variantas: už atgautą energiją | 0,06655 €/kWh | 0,08107 €/kWh | [ESO][eso-budai] |
| 2 variantas: už leistiną generuoti galią | 4,7916 €/kW/mėn. | 5,9532 €/kW/mėn. | [ESO][eso-budai] |
| 3 variantas: tinklams paliekama dalis | 35 % | 38 % | [ESO][eso-budai] |
| VIAP nuo visos į tinklą atiduotos energijos | – | 0,0121605 €/kWh | [ESO DUK][eso-viap] |
| Iš tiekėjo perkamos energijos kaina | 0,235 €/kWh | 0,295 €/kWh | [Ignitis][ignitis] |

3 variantui iš pradžių buvo paskelbta 46 %, bet 2026 m. gruodį VERT ištaisė skaičiavimo klaidą į 38 %.

## Kaip skaičiuojama

Atgauta energija yra ta iš tinklo suvartotos energijos dalis, kurią padengia anksčiau atiduota energija. Kas viršija šį kiekį, perkama iš tiekėjo.

| Variantas | Metinė kaina |
|---|---|
| 1 | atgauta kWh × 0,08107 € + perkama kWh × tiekėjo kaina + VIAP |
| 2 | galia kW × 5,9532 € × 12 mėn. + perkama kWh × tiekėjo kaina + VIAP |
| 3 | perkama kWh × tiekėjo kaina + VIAP, kai atgauti galima tik 62 % atiduotos energijos |

VIAP = visa į tinklą atiduota energija × 0,0121605 €. Jis visiems variantams vienodas, todėl keičia sumą, bet ne pigiausią variantą.

**Pavyzdys.** Į tinklą atiduota 6650 kWh, iš tinklo suvartota 2150 kWh, galia 10 kW:

| 1 variantas | 2 variantas | 3 variantas |
|---|---|---|
| 255,17 € | 795,25 € | 80,87 € |

## Prielaidos ir ribojimai

- **Perteklius vertinamas 0 €/kWh.** Per dvejų metų kaupimo laikotarpį neatgautą energiją tiekėjas turi kompensuoti, bet 2026–2028 m. kaina paaiškės tik laikotarpiui pasibaigus. Orientyras: už 2024–2026 m. ESO garantinio tiekimo klientams mokėjo 0,0537 €/kWh. Kainą ir kiekio ribą galima įvesti nustatymuose.
- **Tiekėjo kaina galioja iki 2027 m. birželio 30 d.** Tai „Ignitis“ visuomeninio tiekimo plano „Standartinis“ kaina, viena laiko zona.
- **4 atsiskaitymo būdas (pagal persiuntimo tarifą) neskaičiuojamas.** Pasirinkus vienos laiko zonos planą jis visada brangesnis už 1 variantą, o kelių zonų planuose rezultatas priklauso nuo vartojimo laiko.
- **Neįtraukti** mėnesiniai planų ir tiekėjų mokesčiai bei vidutinės įtampos tarifai.
- **Nepatikslinta,** ar už atgautą energiją taikoma papildoma buitinių vartotojų persiuntimo dedamoji (0,00237886 €/kWh), todėl ji neįtraukta.

Skaičiavimai yra orientaciniai. Prieš keisdami atsiskaitymo būdą, pasitikrinkite kainas ESO ir savo tiekėjo puslapiuose.

## Kūrimas

Reikia [Node.js](https://nodejs.org/) ir [Yarn 1](https://classic.yarnpkg.com/).

```sh
yarn              # įdiegti priklausomybes
yarn dev          # paleisti vietinę versiją
yarn test --run   # paleisti testus
yarn run check    # patikrinti ir suformatuoti kodą
yarn build        # sukurti puslapį /docs kataloge
```

GitHub Pages publikuoja `/docs` katalogą, todėl po pakeitimų įvykdykite `yarn build` ir įkelkite atnaujintą `/docs`.

### Kaip atnaujinti tarifus

1. Pakeiskite reikšmes ir šaltinių nuorodas `constants.js`. ESO sprendimuose kainos dažnai nurodytos be PVM, o čia jos turi būti su PVM (× 1,21).
2. Pakeiskite metus ir versiją `index.html`, `package.json` ir šiame faile.
3. Paleiskite testus ir `yarn build`.

## Nuorodos

- [ESO gaminančių vartotojų atsiskaitymo būdai 2027 metais][eso-budai]
- [ESO tarifų planai ir kainos 2027 metais](https://www.eso.lt/namams/elektra/tarifu-planai-kainos-atsiskaitymas/tarifu-planai-ir-kainos-2027-metais/5167)
- [ESO: VIAP mokestis gaminantiems vartotojams][eso-viap]
- [Ignitis elektros kainos namams][ignitis]

[eso-budai]: https://www.eso.lt/namams/elektra/tarifu-planai-kainos-atsiskaitymas/gaminanciu-vartotoju-atsiskaitymo-budai-2027-metais/5221
[eso-viap]: https://www.eso.lt/duk/viap-mokestis-gaminantiems-vartotojams-304
[ignitis]: https://ignitis.lt/elektra-namams
