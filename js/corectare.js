// Corectarea răspunsurilor. Folosită de index.html și de verificare.html.
(function () {
  // Aduce două scrieri ale aceluiași răspuns la aceeași formă:
  // fără majuscule, punctuație, paranteze și spații duble.
  function normalizeaza(text) {
    return String(text)
      .normalize('NFC')
      .toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/[.,!?;:…"'`*_«»„”“’‘[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Forma fără æ, ø, å, ca să putem spune „aproape corect”.
  function faraLitereSpeciale(text) {
    return text
      .replace(/æ/g, 'ae')
      .replace(/ø/g, 'o')
      .replace(/å/g, 'a')
      .replace(/oe/g, 'o')
      .replace(/aa/g, 'a');
  }

  // „boka/boken” sau „boka sau boken” înseamnă două variante.
  function variante(raspuns) {
    return String(raspuns)
      .replace(/\([^)]*\)/g, ' ')
      .split(/\s*\/\s*|\s+sau\s+|\s+eller\s+/i)
      .map(normalizeaza)
      .filter(Boolean);
  }

  // Întoarce 'corect', 'aproape' (doar æ, ø, å greșite) sau 'gresit'.
  function corecteaza(raspuns, intrebare) {
    const date = variante(raspuns);
    if (date.length === 0) return 'gresit';

    const bune = intrebare.raspunsuri.concat(intrebare.acceptate || []).map(normalizeaza);
    if (date.every(v => bune.includes(v))) return 'corect';

    const buneSimplu = bune.map(faraLitereSpeciale);
    if (date.every(v => buneSimplu.includes(faraLitereSpeciale(v)))) return 'aproape';

    return 'gresit';
  }

  // Citește o listă numerotată, inclusiv dacă are Markdown sau e un tabel.
  function citesteRaspunsuri(text) {
    const gasite = new Map();
    for (const linie of String(text).split(/\r?\n/)) {
      const curat = linie.replace(/[*`|]/g, ' ').trim().replace(/^[-•]\s+/, '');
      const potrivire = curat.match(/^(\d{1,3})(?:\s*[.):–-]\s*|\s+)(\S.*)$/);
      if (!potrivire) continue;
      const numar = Number(potrivire[1]);
      if (!gasite.has(numar)) gasite.set(numar, potrivire[2].trim());
    }
    return gasite;
  }

  // Corectează toată lista. Întrebările fără răspuns primesc 'lipsa'.
  function puncteaza(text, intrebari) {
    const raspunsuri = citesteRaspunsuri(text);
    return intrebari.map((intrebare, i) => {
      const numar = i + 1;
      const raspuns = raspunsuri.get(numar);
      return {
        numar,
        intrebare,
        raspuns: raspuns || '',
        rezultat: raspuns === undefined ? 'lipsa' : corecteaza(raspuns, intrebare)
      };
    });
  }

  window.Corectare = { normalizeaza, corecteaza, citesteRaspunsuri, puncteaza };
})();
