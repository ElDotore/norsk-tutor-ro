# Cum contribui

## Ai găsit o greșeală

Deschide un Issue și scrie unde e greșeala, care e forma corectă și de unde știi. Pentru formele cuvintelor, un link la [ordbokene.no](https://ordbokene.no) e de ajuns.

## Ai testat un model

Deschide un Issue cu raportul copiat din secțiunea „Testează un model”. Scrie și ce model ai folosit și dacă avea alte instrucțiuni.

## Vrei să adaugi o întrebare

1. Adaugă întrebarea la sfârșitul listei din `date/intrebari.js`, ca să nu se schimbe numerotarea testului:

   ```js
   { id: 'verb-13', nivel: 'A2', categorie: 'verb',
     intrebare: 'Care este trecutul simplu al verbului [[å se]] (a vedea)?',
     raspunsuri: ['så'],
     explicatie: '[[Å se]] este neregulat: [[ser – så – har sett]].' }
   ```

2. Deschide `verificare.html` în browser. Toate verificările trebuie să treacă.
3. Trimite un Pull Request.

Reguli pentru întrebări:

- Au un singur răspuns posibil. Dacă bokmål acceptă mai multe forme, le treci pe toate la `raspunsuri`.
- Textul norvegian stă între `[[` și `]]`.
- Explicația are una sau două propoziții, în română.
- Textul e scris de tine, nu copiat din manuale sau din cursuri plătite.

`verificare.html` își încarcă datele din folderele `date` și `js`, deci deschide-l din folderul proiectului.
