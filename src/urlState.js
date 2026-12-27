// Nustatymai koduojami URL adreso parametruose, kad nuorodą būtų galima
// išsaugoti adresyne ir nereikėtų visko įvedinėti iš naujo.
// Į adresą rašomos tik nuo numatytųjų besiskiriančios reikšmės.

export function parseUrlState({ search, defaults }) {
  const params = new URLSearchParams(search);
  const state = { ...defaults };

  for (const key of Object.keys(defaults)) {
    const value = Number.parseFloat(params.get(key));

    // Neigiamos reikšmės negalimos ir formoje (min="0")
    if (Number.isFinite(value) && value >= 0) {
      state[key] = value;
    }
  }

  return state;
}

export function buildUrlSearch({ state, defaults }) {
  const params = new URLSearchParams();

  for (const key of Object.keys(defaults)) {
    if (state[key] !== defaults[key]) {
      params.set(key, String(state[key]));
    }
  }

  const search = params.toString();

  return search ? `?${search}` : "";
}
