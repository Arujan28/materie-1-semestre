# 🎓 Appunti & Materiali — 1° Semestre
### Corso di Laurea in Informatica &bull; DMI — Università degli Studi di Catania (UniCT)
**Autore:** [@Arujan28](https://github.com/Arujan28)

---

Benvenuto nell'archivio completo degli appunti, dispense didattiche, esercizi svolti, codice Assembly e schemi Logisim per il **1° Semestre del 1° Anno di Informatica**.

🌐 **Portale Web Interattivo:** questo repository include una web app integrata (`index.html`) con motore di ricerca, filtri per materia, visualizzatore di codice ARM Assembly con syntax highlighting e download diretto di tutti i materiali.

---

## 📚 Materie e Contenuti

| Materia | Contenuti Principali | Formato |
| :--- | :--- | :--- |
| **📐 Algebra Lineare** | Teoria, lezioni n.8 e n.9, raccolta completa di esercizi svolti (Bonacini, Cinquegrani). | PDF |
| **💻 Architettura degli Elaboratori** | Numerazione, Aritmetica modulare, Circuiti sequenziali, Registri/Memoria, Flip-Flop, 27 programmi ARM Assembly, 25 circuiti digitali Logisim. | PDF, `.s`, `.circ` |
| **⌨️ Programmazione 1** | Tracce ed esercitazioni di laboratorio (Lab 1–5), progetti d'esame (*Orbita*, *Scontrino*), file e casi di test. | PDF, TXT |
| **🔢 Strutture Discrete** | Dispense teoriche Parte 1 e 2, spiegazioni semplificate, riassunti di lezione, relazioni e funzioni. | PDF |

---

## 📁 Struttura del Repository

```text
├── Algebra Lineare/                 # Dispense teoriche ed eserciziari svolti
├── architettura degli elaboratori/  # Appunti, handout e progetti pratici
│   ├── appunti vari/                # Handout su numerazione, CPU, memoria, bitwise
│   ├── assembly/                    # 27 script in Assembly ARM (.s) con visualizzatore
│   └── Logism/                      # 25 circuiti logici digitali per Logisim (.circ)
├── Programmazione 1/                # Esercitazioni di laboratorio e progetti
│   └── tracce esercizi/             # Tracce ufficiali dei laboratori e casi di test
├── Strutture Discrete/              # Dispense teoriche e riassunti
├── data.js                          # Catalogo dati e codice Assembly per il portale
├── index.html                       # Portale Web interattivo e responsive (GitHub Pages)
└── README.md                        # Questa documentazione
```

---

## 🚀 Come visualizzare il Portale Web

### 1. Online (GitHub Pages)
Puoi navigare il sito direttamente online da qualsiasi dispositivo tramite GitHub Pages:
👉 `https://arujan28.github.io/materie-1-semestre/` *(dopo l'attivazione nelle impostazioni del repository)*

### 2. In locale
Ti basta fare doppio clic sul file `index.html` all'interno della cartella: non è richiesto alcun server o installazione aggiuntiva.

---

## 🛠️ Strumenti consigliati
- **Logisim Evolution**: per aprire ed eseguire i file di circuito `.circ` presenti nella cartella Architettura.
- **VisUAL2 / QEMU**: per simulare ed eseguire gli script in Assembly ARM a 32-bit (`.s`).
- **GCC / Clang**: per compilare i programmi C++ di Programmazione 1.