# norsk-tutor-ro

Învață norvegiană (bokmål) cu explicații în română: exerciții, materiale și instrucțiuni pentru un profesor AI. E gratuit și merge în browser, fără instalare și fără cont.

**In English:** Free, open-source Norwegian (Bokmål) practice for Romanian speakers. It includes 60 exercises with every rule explained in Romanian, tutor instructions for ChatGPT or any other model, A1–A2 study materials, and a test that scores how accurately a model handles Norwegian when asked in Romanian. It runs in the browser with nothing to install.

## Ce găsești aici

| Secțiune | Ce face |
|---|---|
| Exersează | 60 de exerciții pe șapte teme. După fiecare răspuns vezi regula. |
| Profesor AI | Instrucțiuni gata de copiat într-un proiect ChatGPT sau în alt model. |
| Testează un model | Aceleași 60 de întrebări pentru orice model, cu scor pe teme și lista greșelilor. |

## Cum îl folosești

- **Online:** deschide linkul din secțiunea „About” a paginii de GitHub.
- **Pe calculator:** alege Code → Download ZIP, dezarhivează și deschide `index.html` cu dublu clic.

## De ce există testul pentru modele

Un începător nu-și dă seama când un model îi explică greșit. Testul arată unde greșește un model înainte să te bazezi pe el. Are și capcane pentru vorbitorii de română: „halv åtte” (7:30), vârsta spusă cu „å være”, „hvis” și „om”, „sin” și „hans”.

Scorul arată doar formele cerute în test. Nu măsoară cât de bine explică modelul și nici cât de natural vorbește.

## Structura

| Fișier | Conținut |
|---|---|
| `index.html` | pagina cu exerciții, profesor și test |
| `date/intrebari.js` | întrebările, răspunsurile și explicațiile |
| `date/instructiuni.js` | instrucțiunile profesorului AI |
| `materiale/` | gramatică, vocabular și dialoguri pentru A1–A2 |
| `js/corectare.js` | corectarea răspunsurilor |
| `verificare.html` | verificări automate ale datelor și ale corectării |

## Stadiu

Versiunea 0.1, nivel A1–A2. Conținutul a fost scris cu ajutorul unui model AI. Formele substantivelor și verbelor, comparația adjectivelor și ortografia din vocabular, dialoguri și întrebări au fost verificate automat în [Bokmålsordboka](https://ordbokene.no). Explicațiile și dialogurile nu au fost încă revizuite de un vorbitor nativ.

## Cum poți ajuta

- Vorbești norvegiană? Citește dialogurile și explicațiile și spune ce nu sună natural.
- Înveți norvegiană? Scrie ce ți-a fost neclar.
- Ai testat un model? Trimite raportul.

Detaliile sunt în [CONTRIBUTING.md](CONTRIBUTING.md).

## Licență

[MIT](LICENSE)
