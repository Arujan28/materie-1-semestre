window.QUIZ_QUESTIONS = [
  {
    "id": "M1-01",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Compilazione per il Debugging (Flag -g)",
    "difficolta": "Base",
    "domanda": "Quando compiliamo un programma C per analizzarlo con il debugger lldb, quale flag è indispensabile aggiungere affinché lldb possa leggere i nomi delle variabili e le righe di codice sorgente?",
    "codice": "",
    "opzioni": [
      "-Wall, che include automaticamente la tabella dei simboli di debug",
      "-o, che indirizza l'output del compilatore verso lldb",
      "-g, mantenendo attivo anche -Wall per i messaggi di avviso",
      "-E, per conservare i riferimenti alle righe prima del preprocessing"
    ],
    "corretta": 2,
    "spiegazione": "Nella guida al setup si specifica che per consentire a lldb di leggere i nomi delle variabili e le righe di codice occorre compilare aggiungendo il flag -g (mantenendo sempre attivo anche -Wall)."
  },
  {
    "id": "M1-02",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Comandi Fondamentali di lldb",
    "difficolta": "Intermedia",
    "domanda": "Durante una sessione di debug in lldb, il programma è fermo su una riga che contiene la chiamata a una funzione. Qual è la differenza tra eseguire il comando next (n) e il comando step (s)?",
    "codice": "",
    "opzioni": [
      "next riavvia l'esecuzione dal primo breakpoint, mentre step la termina",
      "next esegue la riga corrente passando oltre la chiamata (step over), mentre step entra all'interno della funzione chiamata (step in)",
      "next stampa tutte le variabili locali del frame, mentre step ne stampa una sola",
      "next avanza di un'istruzione assembly, mentre step avanza fino alla fine del main"
    ],
    "corretta": 1,
    "spiegazione": "Dalla tabella dei comandi fondamentali di lldb: next (n) esegue la riga di codice corrente e passa alla successiva (step over), mentre step (s) entra all'interno della funzione chiamata nella riga corrente (step in)."
  },
  {
    "id": "M1-03",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Comandi Fondamentali di lldb",
    "difficolta": "Intermedia",
    "domanda": "All'interno della shell (lldb), quale sequenza di comandi abbreviati permette nell'ordine di impostare un breakpoint alla riga 6, avviare l'esecuzione fino al breakpoint e stampare tutte le variabili locali della funzione corrente?",
    "codice": "",
    "opzioni": [
      "b 6, poi r, poi v",
      "b main, poi c, poi p",
      "s 6, poi r, poi n",
      "b 6, poi n, poi q"
    ],
    "corretta": 0,
    "spiegazione": "In lldb le scorciatoie indicate nella guida sono: b 6 (breakpoint set --line 6) per il breakpoint alla riga 6, r (run) per avviare fino al primo breakpoint e v (frame variable) per stampare tutte le variabili locali nella funzione corrente."
  },
  {
    "id": "M1-04",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Passo 2: Configurazione Progetto per Progetto",
    "difficolta": "Base",
    "domanda": "Per il debug grafico in VS Code con CodeLLDB, la cartella .vscode contiene i file tasks.json e launch.json. Qual è il ruolo specifico di ciascuno dei due file?",
    "codice": "",
    "opzioni": [
      "tasks.json memorizza i breakpoint impostati nell'editor; launch.json elenca le estensioni installate",
      "tasks.json configura il sottosistema WSL su Windows; launch.json imposta i flag di warning del linker",
      "tasks.json definisce i profili globali di VS Code; launch.json contiene il codice sorgente di fallback",
      "tasks.json definisce come compilare il programma prima di avviarlo; launch.json definisce come avviare il debugger collegandolo all'eseguibile compilato"
    ],
    "corretta": 3,
    "spiegazione": "Nella configurazione progetto per progetto in VS Code, .vscode/tasks.json definisce il task di compilazione (es. clang con -g) e .vscode/launch.json definisce come avviare il debugger lldb sull'eseguibile generato tramite preLaunchTask."
  },
  {
    "id": "M1-05",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Piattaforma macOS",
    "difficolta": "Base",
    "domanda": "Perché nella toolchain del corso su macOS (in particolare su processori Apple Silicon M1/M2/M3/M4) si utilizza esclusivamente lldb anziché il classico gdb?",
    "codice": "",
    "opzioni": [
      "Perché gdb non supporta la compilazione di file con estensione .c",
      "Perché su Apple Silicon gdb non è più supportato ed è instabile, mentre lldb offre prestazioni native e integrazione diretta con VS Code",
      "Perché gdb funziona soltanto all'interno di PowerShell su Windows",
      "Perché clang non genera informazioni di debug compatibili con alcun altro compilatore"
    ],
    "corretta": 1,
    "spiegazione": "La nota su Apple Silicon chiarisce che sui Mac ARM il classico debugger gdb non è più supportato ed è instabile; lldb è invece lo standard moderno nativo incluso nei Command Line Tools di Apple."
  },
  {
    "id": "M1-06",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Passo 2: Importazione del Profilo del Corso (Prog1-OZ)",
    "difficolta": "Base",
    "domanda": "Quali caratteristiche distinguono il profilo obbligatorio Prog1-OZ in VS Code e quale documentazione ufficiale di riferimento è accessibile anche durante le prove d'esame?",
    "codice": "",
    "opzioni": [
      "Abilita il completamento automatico tramite IA e utilizza la documentazione ufficiale Microsoft Learn",
      "Compila automaticamente ogni file al salvataggio senza terminale e usa esclusivamente man gdb",
      "Disabilita l'autocompletamento invasivo, installa l'estensione CodeLLDB, e il riferimento ufficiale per il C è DevDocs (devdocs.io/c/)",
      "Sostituisce il terminale Unix con il Prompt dei comandi Windows e usa la documentazione di Python"
    ],
    "corretta": 2,
    "spiegazione": "Il profilo Prog1-OZ isola l'ambiente del corso, disabilita l'autocompletamento invasivo per abituare a scrivere la sintassi e installa CodeLLDB; la documentazione ufficiale di riferimento per il linguaggio C, accessibile anche agli esami, è DevDocs (https://devdocs.io/c/)."
  },
  {
    "id": "M1-07",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "John von Neumann e lo Stored Program Concept (1945)",
    "difficolta": "Base",
    "domanda": "In che modo lo Stored Program Concept (1945) di John von Neumann ha superato il limite strutturale di macchine precedenti come la Pascalina e l'ENIAC?",
    "codice": "",
    "opzioni": [
      "Memorizzando le istruzioni del programma nello stesso spazio fisico di memoria (RAM) dei dati, rendendo l'hardware generico e riprogrammabile senza interventi fisici",
      "Sostituendo la memoria RAM con i registri interni della CPU per eliminare completamente il bus di sistema",
      "Introducendo un interprete hardware che traduce direttamente il linguaggio C senza bisogno di codice binario",
      "Utilizzando ruote dentate programmabili al posto delle valvole termoioniche per ridurre i consumi"
    ],
    "corretta": 0,
    "spiegazione": "Mentre nella Pascalina l'algoritmo era negli ingranaggi e nell'ENIAC cambiare programma richiedeva il ricablaggio fisico dei cavi, von Neumann intuì di memorizzare sia i dati che le istruzioni nella RAM, trasformando il computer in una macchina universale."
  },
  {
    "id": "M1-08",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Il Collo di Bottiglia di Von Neumann ed i Registri CPU",
    "difficolta": "Intermedia",
    "domanda": "Che cosa provoca il cosiddetto 'Collo di Bottiglia di Von Neumann' e quale soluzione architetturale adottano i progettisti all'interno della CPU per mitigarlo?",
    "codice": "",
    "opzioni": [
      "La lentezza della ALU nell'eseguire somme binarie; si risolve sostituendo la ALU con il linker",
      "L'impossibilità della RAM di ospitare sia codice che dati; si risolve salvando i programmi sull'hard disk",
      "La mancanza di istruzioni binarie per l'I/O; si risolve saldando la libreria stdio.h dentro il silicio",
      "Il trasferimento continuo di dati sul Bus tra CPU e RAM esterna; si risolve saldando nella CPU celle velocissime chiamate Registri"
    ],
    "corretta": 3,
    "spiegazione": "Inviare e prelevare continuamente dati dalla RAM esterna attraverso il Bus rallenterebbe l'elaborazione di oltre il 90%. Per questo la CPU dispone di Registri interni velocissimi su cui copia i dati per far operare istantaneamente la ALU."
  },
  {
    "id": "M1-09",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Dal Codice Umano all’Assembly: L’Illusione delle Variabili",
    "difficolta": "Avanzata",
    "domanda": "Considerando il seguente frammento C e la sua traduzione in Assembly vista a lezione, quale affermazione descrive correttamente ciò che accade 'sotto il cofano'?",
    "codice": "int main(void) {\n    int x = 3;\n    int y = 5;\n    return x + y;\n}",
    "opzioni": [
      "La CPU crea una tabella testuale con i nomi 'x' e 'y' nei registri per tutta la durata del programma",
      "Il preprocessore sostituisce 'x' e 'y' con macro numeriche prima ancora di allocare spazio nello stack",
      "I nomi x e y scompaiono: i valori vengono salvati in locazioni di RAM sullo stack, ricaricati in registri della CPU, sommati e il risultato viene posto nel registro di ritorno prima di ret",
      "La somma x + y viene eseguita direttamente nella RAM senza mai transitare per i registri della CPU"
    ],
    "corretta": 2,
    "spiegazione": "I nomi delle variabili sono un'astrazione ad alto livello del C. In Assembly x e y diventano offset di memoria sullo stack (es. [rbp-4] e [rbp-8] o [sp, #8] e [sp, #4]), vengono caricati nei registri per eseguire add e il risultato finisce nel registro di ritorno (eax / w0) restituito da ret."
  },
  {
    "id": "M1-10",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Anatomia della Toolchain del Compilatore (Le 4 Fasi)",
    "difficolta": "Intermedia",
    "domanda": "Avendo due file sorgenti main.c e helper.c da trasformare in un unico eseguibile app passando per i file oggetto, quale sequenza di fasi e comandi della toolchain GCC è corretta?",
    "codice": "",
    "opzioni": [
      "gcc -E main.c -o main.o, gcc -E helper.c -o helper.o, poi gcc -S main.o helper.o -o app",
      "gcc -c main.c -o main.o e gcc -c helper.c -o helper.o (assembler -> file oggetto), poi gcc main.o helper.o -o app (linker -> eseguibile)",
      "gcc -S main.c -o main.o e gcc -S helper.c -o helper.o, poi objdump -d app",
      "gcc main.c -o main.i e gcc helper.c -o helper.i, poi hexdump -C main.i helper.i -o app"
    ],
    "corretta": 1,
    "spiegazione": "Il flag -c compila e assembla i singoli sorgenti fermandosi prima del linking per produrre file oggetto binari rilocabili (.o); successivamente il linker unisce i file oggetto e le librerie di sistema in un unico eseguibile (gcc main.o helper.o -o app)."
  },
  {
    "id": "M1-11",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Esercizio 8: Errore nel preprocessore",
    "difficolta": "Avanzata",
    "domanda": "Cosa accade provando a compilare il seguente codice in cui è stato omesso il carattere '#' davanti a include?",
    "codice": "include <stdio.h>\nint main(void) {\n    printf(\"Test errore\\n\");\n    return 0;\n}",
    "opzioni": [
      "Il preprocessore ignora la riga perché priva di '#' e il compilatore vero e proprio fallisce cercando di interpretare 'include' come codice C (es. unknown type name 'include')",
      "Il preprocessore riconosce comunque la parola chiave include ed espande stdio.h generando solo un warning",
      "Il linker segnala un errore perché manca il file oggetto stdio.o, ma la fase di compilazione riesce",
      "Il programma compila correttamente ma restituisce un exit status diverso da 0 in esecuzione"
    ],
    "corretta": 0,
    "spiegazione": "Il preprocessore (cpp) elabora esclusivamente le righe che iniziano con #. Senza #, la riga giunge intatta al compilatore che tenta di interpretare 'include' come nome di tipo o identificatore C, generando immediatamente un errore di sintassi/tipo."
  },
  {
    "id": "M1-12",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Anatomia della Toolchain del Compilatore (Le 4 Fasi)",
    "difficolta": "Intermedia",
    "domanda": "Quali strumenti da terminale sono stati utilizzati a lezione per ispezionare rispettivamente i codici operativi in Assembly di un file oggetto main.o e l'intero contenuto esadecimale dell'eseguibile finale main?",
    "codice": "",
    "opzioni": [
      "gcc -E per main.o e echo $? per main",
      "which per main.o e man ascii per main",
      "gcc -S per main.o e lldb -p per main",
      "objdump -d main.o per disassemblare il file oggetto e hexdump -C main per il dump esadecimale dell'eseguibile"
    ],
    "corretta": 3,
    "spiegazione": "Nella Lezione 1, objdump -d main.o converte i byte binari del file oggetto nelle corrispondenti istruzioni assembly ed esadecimali, mentre hexdump -C main visualizza in formato esadecimale l'intero eseguibile completo di intestazioni e percorsi alle librerie dinamiche."
  },
  {
    "id": "M1-13",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Comandi e Scorciatoie di Base",
    "difficolta": "Base",
    "domanda": "In una shell Unix (bash o zsh), dopo aver compilato l'eseguibile 'somma' nella cartella corrente, perché è necessario scrivere './somma' anziché semplicemente 'somma'?",
    "codice": "",
    "opzioni": [
      "Perché './' attiva automaticamente i permessi di amministratore necessari al programma",
      "Perché './' indica alla shell di eseguire il file in modalità debug tramite lldb",
      "Perché il prefisso './' dice alla shell di cercare l'eseguibile proprio nella cartella corrente (invece che nelle directory di sistema in $PATH)",
      "Perché senza './' il terminale interpreta il nome del programma come comando cd"
    ],
    "corretta": 2,
    "spiegazione": "Il comando ./<eseguibile> (Execute local) indica esplicitamente alla shell Unix di cercare e avviare il file binario presente nella cartella corrente, a differenza dei comandi di sistema cercati nelle directory di $PATH."
  },
  {
    "id": "M1-14",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Interrogare il Sistema Operativo con echo $?",
    "difficolta": "Intermedia",
    "domanda": "Compilando ed eseguendo il programma sottostante in un terminale Unix/WSL e lanciando subito dopo il comando 'echo $?', cosa appare sullo schermo?",
    "codice": "#include <stdio.h>\nint main(void) {\n    printf(\"Test\");\n    return 42;\n}",
    "opzioni": [
      "Viene stampato 0, perché printf ha funzionato senza errori",
      "Viene stampato 42, ovvero l'Exit Status restituito da return al Sistema Operativo",
      "Non viene stampato nulla, perché 42 non è un codice di uscita valido",
      "Viene stampato Test42 in un'unica riga al momento del return"
    ],
    "corretta": 1,
    "spiegazione": "L'istruzione return 42; nel main consegna il valore 42 come Exit Status al Sistema Operativo. Dopo l'esecuzione del programma, il comando echo $? legge e stampa il codice di uscita dell'ultimo processo terminato (42)."
  },
  {
    "id": "M1-15",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 1",
    "sezione": "Il Punto e Virgola (;) come Terminatore",
    "difficolta": "Intermedia",
    "domanda": "Quale tra le seguenti affermazioni sulla sintassi di base del linguaggio C è corretta?",
    "codice": "",
    "opzioni": [
      "Il punto e virgola ';' è un terminatore di istruzione, il codice è free-form rispetto agli spazi fuori dalle stringhe, e per stampare un backslash letterale in printf occorre scrivere '\\\\'",
      "Il punto e virgola ';' è un separatore facoltativo a fine blocco, mentre i commenti '//' e '/* ... */' restano nel file oggetto per il debugger",
      "Il compilatore C richiede obbligatoriamente l'indentazione a 4 spazi, pena un errore di compilazione",
      "Per stampare una riga vuota o un backslash in printf, il preprocessore trasforma automaticamente '\\' singolo in testo letterale"
    ],
    "corretta": 0,
    "spiegazione": "In C il punto e virgola ';' è un statement terminator obbligatorio; il compilatore ignora whitespace (spazi, tab, ritorni a capo) fuori dai letterali stringa; i commenti sono eliminati dal preprocessore; per stampare un '\\' testuale bisogna effettuare l'escape con '\\\\'."
  },
  {
    "id": "M1-16",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Dichiarazioni con Inizializzazione e Dichiarazioni Disgiunte",
    "difficolta": "Intermedia",
    "domanda": "Considerando il codice sottostante, quale affermazione descrive correttamente il comportamento del compilatore e il valore di 'score'?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int score;\n    printf(\"%d\\n\", score);\n    return 0;\n}",
    "opzioni": [
      "Il programma compila e stampa sempre 0 perché lo Stack viene azzerato ad ogni dichiarazione",
      "La compilazione fallisce sempre con errore bloccante perché score non è inizializzata",
      "La variabile score viene allocata automaticamente nello Heap con valore NULL",
      "Il programma compila (eventualmente con warning se -Wall è attivo) ma stampa un valore spazzatura (garbage value) imprevedibile presente in RAM"
    ],
    "corretta": 3,
    "spiegazione": "Dichiarare una variabile locale senza inizializzarla riserva la cella di memoria nello Stack senza azzerarla: leggerne il valore restituisce i bit residui di operazioni precedenti in RAM (garbage value). Con -Wall il compilatore può emettere un warning."
  },
  {
    "id": "M1-17",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Identità di Assegnamento: Lvalue vs Rvalue",
    "difficolta": "Intermedia",
    "domanda": "Date due variabili intere x e y, quale delle seguenti istruzioni genera un errore di compilazione legato alla distinzione tra lvalue e rvalue?",
    "codice": "",
    "opzioni": [
      "y = x = 5;",
      "y = (x = 2 * 3) + 4;",
      "x + y = 10;",
      "x = y + 3;"
    ],
    "corretta": 2,
    "spiegazione": "L'operatore di assegnamento '=' richiede a sinistra un lvalue, ossia una locazione di memoria fisica persistente e modificabile (come x o y). L'espressione 'x + y' è un rvalue (valore temporaneo calcolato), quindi 'x + y = 10;' non può compilare."
  },
  {
    "id": "M1-18",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "L’Input dall’Utente: La Funzione scanf",
    "difficolta": "Avanzata",
    "domanda": "Quale dei seguenti frammenti legge correttamente un numero reale di tipo double da tastiera con scanf e perché l'alternativa con %f è pericolosa?",
    "codice": "",
    "opzioni": [
      "scanf(\"%lf\", raggio); perché '&' serve solo per le variabili di tipo int",
      "scanf(\"%lf\", &raggio); usare %f in scanf corrompe la memoria scrivendo 4 byte (float) invece degli 8 byte di un double",
      "scanf(\"%f\", &raggio); usare %lf in scanf provoca sempre un errore di sintassi in compilazione",
      "scanf(\"%d\", &raggio); perché scanf converte automaticamente ogni intero letto in double"
    ],
    "corretta": 1,
    "spiegazione": "A differenza di printf (dove %f funziona per double), in scanf è obbligatorio usare %lf e passare l'indirizzo della variabile con '&': usare %f in scanf fa scrivere 4 byte anziché 8 byte, corrompendo la memoria."
  },
  {
    "id": "M1-19",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Esempio di Valutazione delle Espressioni",
    "difficolta": "Avanzata",
    "domanda": "Cosa stampa a schermo il seguente programma C, sfruttando il principio che ogni espressione in C restituisce un valore?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int x = 0;\n    int y = 0;\n    y = (x = 2 * 3) + 4;\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
    "opzioni": [
      "6 10",
      "0 10",
      "6 6",
      "Errore di compilazione perché non si può inserire '=' dentro un'espressione aritmetica"
    ],
    "corretta": 0,
    "spiegazione": "Prima si risolve la parentesi interna: 2 * 3 vale 6, quindi x = 6 scrive 6 in x e restituisce 6 come valore dell'espressione. Poi 6 + 4 restituisce 10, che viene assegnato a y. Quindi stampa '6 10'."
  },
  {
    "id": "M1-20",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Espressioni Aritmetiche, Precedenza ed Associatività",
    "difficolta": "Intermedia",
    "domanda": "Considerando la tabella di precedenza e associatività degli operatori in C, quale valore assume la variabile z al termine di queste istruzioni?",
    "codice": "int a = 2, b = 3, c = 4;\nint z = 0;\nz = -a + b * c % 5;\nz += 10;",
    "opzioni": [
      "12",
      "14",
      "11",
      "10"
    ],
    "corretta": 3,
    "spiegazione": "L'operatore unario '-' ha priorità massima: -a vale -2. Poi '*' e '%' hanno priorità 2 e associatività da sinistra a destra: b * c = 12, poi 12 % 5 = 2. Quindi -2 + 2 = 0 assegnato a z. Infine z += 10 (z = z + 10) porta z a 10."
  },
  {
    "id": "M1-21",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Il Trabocchetto della Divisione: Intera vs Reale",
    "difficolta": "Intermedia",
    "domanda": "Uno studente scrive il seguente codice per convertire 20.0 gradi Celsius in Fahrenheit. Quale valore stampa a schermo?",
    "codice": "#include <stdio.h>\nint main(void) {\n    double celsius = 20.0;\n    double fahrenheit = celsius * (9 / 5) + 32.0;\n    printf(\"%.1f\\n\", fahrenheit);\n    return 0;\n}",
    "opzioni": [
      "68.0",
      "52.0",
      "72.0",
      "Errore di compilazione per divisione tra tipi incompatibili"
    ],
    "corretta": 1,
    "spiegazione": "All'interno delle parentesi (9 / 5), entrambi gli operandi sono int: il C esegue una divisione intera troncando 1.8 a 1. Quindi il calcolo diventa 20.0 * 1 + 32.0 = 52.0. Per evitare il troncamento occorre scrivere 9.0 / 5.0."
  },
  {
    "id": "M1-22",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Come il C rappresenta la Verità",
    "difficolta": "Base",
    "domanda": "In C, quale valore stampa il seguente programma considerando la rappresentazione dei valori logici e l'operatore '!'?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int flag = -5;\n    int x = (flag && 10) + (!flag);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
    "opzioni": [
      "0",
      "-4",
      "1",
      "2"
    ],
    "corretta": 2,
    "spiegazione": "In C lo 0 rappresenta Falso mentre qualsiasi valore diverso da zero (anche negativo, come -5) è Vero. Quindi (flag && 10) restituisce 1, mentre (!flag) restituisce 0. La loro somma vale 1."
  },
  {
    "id": "M1-23",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "Esercizio 8: La trappola dell’assegnamento nel confronto",
    "difficolta": "Intermedia",
    "domanda": "Cosa stampa esattamente questo frammento in cui è stato scritto '=' al posto di '==' nella condizione dell'if?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int stato = 0;\n    if (stato = 1) {\n        printf(\"Attivo:%d\\n\", stato);\n    } else {\n        printf(\"Spento:%d\\n\", stato);\n    }\n    return 0;\n}",
    "opzioni": [
      "Attivo:1",
      "Spento:0",
      "Attivo:0",
      "Non stampa nulla perché l'assegnamento nell'if è un errore di sintassi"
    ],
    "corretta": 0,
    "spiegazione": "L'espressione 'stato = 1' assegna 1 alla variabile stato e restituisce il valore assegnato (1). Essendo 1 diverso da 0, la condizione è valutata come Vera (True) e viene eseguito il ramo if, stampando 'Attivo:1'."
  },
  {
    "id": "M1-24",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "La Logica Cortocircuitata (Short-Circuit Evaluation)",
    "difficolta": "Avanzata",
    "domanda": "Analizza il programma seguente. Cosa accade quando 'denominatore' vale 0?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int numeratore = 10;\n    int denominatore = 0;\n    int divisibile = (denominatore != 0) && (numeratore % denominatore == 0);\n    printf(\"%d\\n\", divisibile);\n    return 0;\n}",
    "opzioni": [
      "Il programma crasha con Floating point exception a causa dell'operatore % per 0",
      "Il programma compila ma stampa 1 perché 0 != 0 è falso e viene invertito",
      "Il programma non compila perché non si può usare && fuori da un blocco if",
      "Il programma termina senza errori e stampa 0 grazie al cortocircuito dell'operatore &&"
    ],
    "corretta": 3,
    "spiegazione": "L'operatore && valuta da sinistra a destra e applica il cortocircuito: poiché (denominatore != 0) vale 0 (Falso), l'intera espressione è certamente falsa, quindi la seconda parte con l'operatore modulo % non viene eseguita e si evita il crash."
  },
  {
    "id": "M1-25",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 2",
    "sezione": "La Logica Cortocircuitata (Short-Circuit Evaluation)",
    "difficolta": "Avanzata",
    "domanda": "Nel codice sottostante con bypassaControlli = 1 e divisore = 0, cosa cambia se si inverte l'ordine dei due operandi dell'OR scrivendo if ((dividendo / divisore) > 2 || bypassaControlli)?",
    "codice": "int bypassaControlli = 1;\nint divisore = 0;\nint dividendo = 10;\nif (bypassaControlli || (dividendo / divisore) > 2) {\n    printf(\"Accesso consentito\\n\");\n}",
    "opzioni": [
      "Non cambia nulla perché l'operatore || è commutativo anche in fase di esecuzione",
      "Invertendo l'ordine, la CPU valuta per prima la divisione per zero provocando l'arresto immediato del programma (Floating point exception)",
      "Invertendo l'ordine, il blocco if non viene eseguito ma il programma continua normalmente",
      "Invertendo l'ordine, il compilatore ottimizza automaticamente saltando la divisione grazie a bypassaControlli"
    ],
    "corretta": 1,
    "spiegazione": "Il cortocircuito di || funziona da sinistra a destra: nella versione originale, essendo bypassaControlli vero (1), la seconda parte non viene valutata. Invertendo gli operandi, la CPU esegue subito (dividendo / divisore) con divisore == 0, causando il crash con Floating point exception."
  },
  {
    "id": "M1-26",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Modificatori di tipo, il tipo char (ASCII) e la dipendenza dalla macchina",
    "difficolta": "Intermedia",
    "domanda": "Quale affermazione riguardo alle dimensioni dei tipi in C e all'operatore sizeof è strettamente garantita dallo standard C su qualsiasi architettura compatibile?",
    "codice": "",
    "opzioni": [
      "sizeof(char) è sempre garantito uguale a 1 byte, vale sizeof(short) <= sizeof(int) <= sizeof(long) e il risultato di sizeof (tipo size_t) si stampa con %zu",
      "sizeof(int) è sempre garantito essere 4 byte e sizeof(long) è sempre 8 byte, e si stampano con %d",
      "sizeof calcola l'occupazione di memoria delle variabili a runtime allocando spazio sullo Stack",
      "sizeof(unsigned int) è sempre il doppio di sizeof(int) per contenere i valori positivi raddoppiati"
    ],
    "corretta": 0,
    "spiegazione": "La dimensione dei tipi in C dipende dalla macchina: lo standard garantisce solo sizeof(char) == 1 byte e la relazione d'ordine sizeof(short) <= sizeof(int) <= sizeof(long). Inoltre sizeof è valutato a tempo di compilazione, restituisce size_t e richiede lo specificatore %zu."
  },
  {
    "id": "M1-27",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Modificatori di tipo, il tipo char (ASCII) e la dipendenza dalla macchina",
    "difficolta": "Intermedia",
    "domanda": "Sapendo che in codifica ASCII il carattere 'A' corrisponde al numero 65, cosa stampa a schermo il seguente programma?",
    "codice": "#include <stdio.h>\nint main(void) {\n    char c = 'A';\n    c = c + 2;\n    printf(\"%c %d\\n\", c, c);\n    return 0;\n}",
    "opzioni": [
      "A 67",
      "C 65",
      "C 67",
      "Errore di compilazione: non si può sommare un intero a una variabile char"
    ],
    "corretta": 2,
    "spiegazione": "Sotto il cofano un char è un intero a 8 bit (da -128 a +127 con segno, o da 0 a 255 se unsigned). Sommare 2 a 'A' (65) produce 67, che in ASCII corrisponde al carattere 'C'. Con %c stampa 'C' e con %d stampa 67."
  },
  {
    "id": "M1-28",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "2. Codifica IEEE 754: Perché 0.1 + 0.2 ≠ 0.3",
    "difficolta": "Avanzata",
    "domanda": "Nello standard IEEE 754 a 64 bit per il tipo double (1 bit di segno, 11 bit di esponente con bias 1023, 52 bit di mantissa), come viene rappresentato il numero 0.1?",
    "codice": "",
    "opzioni": [
      "Esattamente, perché 1/10 è una potenza negativa esatta di 2",
      "Con esponente memorizzato uguale a -4 e mantissa di 11 bit",
      "Con segno 0, esponente memorizzato uguale a 0 e mantissa azzerata",
      "In modo approssimato: in base 2 ha espansione binaria infinita (1.10011... * 2^-4), troncata ai 52 bit della mantissa, e l'esponente memorizzato vale -4 + 1023 = 1019"
    ],
    "corretta": 3,
    "spiegazione": "0.1 in binario è periodico infinito (0.000110011..._2 = 1.10011... * 2^-4). I primi 52 bit vanno nella mantissa (introducendo un piccolo errore di arrotondamento) e l'esponente reale -4 viene memorizzato con il bias 1023 come -4 + 1023 = 1019."
  },
  {
    "id": "M1-29",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Conseguenze Pratiche",
    "difficolta": "Avanzata",
    "domanda": "Qual è il valore restituito in C dall'espressione logica (0.1 + 0.2) == 0.3 e quale tecnica va adottata per confrontare correttamente due numeri double a e b?",
    "codice": "",
    "opzioni": [
      "Restituisce 1 (Vero); per sicurezza basta comunque formattare entrambi con %.1f",
      "Restituisce 0 (Falso) a causa degli errori di arrotondamento IEEE 754; bisogna verificare che fabs(a - b) < tolleranza (es. 1e-9)",
      "Restituisce 0 (Falso); bisogna convertirli entrambi in int prima di usare ==",
      "Restituisce nan; bisogna usare la funzione round() prima di confrontarli con =="
    ],
    "corretta": 1,
    "spiegazione": "Per gli errori di arrotondamento della rappresentazione binaria IEEE 754, 0.1 + 0.2 vale circa 0.30000000000000004 e quindi (0.1 + 0.2) == 0.3 restituisce 0 (Falso). Per confrontare due double si controlla che fabs(a - b) sia inferiore a una soglia di tolleranza (es. 1e-9)."
  },
  {
    "id": "M1-30",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Ampiezza Minima e Padding",
    "difficolta": "Intermedia",
    "domanda": "Qual è l'output esatto prodotto dalla seguente chiamata a printf (dove il simbolo '_' indica visivamente uno spazio bianco)?",
    "codice": "printf(\"%05d|%-5s|%.1f%%\", 42, \"C\", 2.54);",
    "opzioni": [
      "00042|C____|2.5%",
      "___42|____C|2.54%",
      "00042|____C|2.5%",
      "42000|C____|2.5%%"
    ],
    "corretta": 0,
    "spiegazione": "%05d stampa 42 su almeno 5 caratteri con padding di zeri a sinistra (00042); %-5s stampa \"C\" su almeno 5 caratteri allineato a sinistra con spazi a destra (C    ); %.1f stampa 2.54 con una cifra decimale (2.5) e %% stampa un singolo carattere '%'."
  },
  {
    "id": "M1-31",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "4. Costanti: Tre Modi per Dare un Nome a un Valore Fisso",
    "difficolta": "Intermedia",
    "domanda": "Quale delle seguenti affermazioni confronta correttamente i letterali tipizzati, 'const' e '#define' in C?",
    "codice": "",
    "opzioni": [
      "Il letterale 3.14 è di default di tipo float, mentre #define crea una variabile immutabile in RAM",
      "Una variabile const può essere dichiarata senza inizializzazione e valorizzata sulla riga seguente, proprio come una macro #define",
      "Il letterale 3.14 è di default double (serve 3.14f per float); const crea una variabile tipizzata che va inizializzata alla dichiarazione; #define esegue una sostituzione testuale nel preprocessore",
      "Non c'è alcuna differenza pratica tra const e #define: entrambi vengono espansi dal preprocessore ed eliminati prima che il compilatore li veda"
    ],
    "corretta": 2,
    "spiegazione": "I letterali decimali senza suffisso (es. 3.14) sono double (per float serve 3.14f). Una costante const ha tipo e scope ed esige inizializzazione contestuale alla dichiarazione. Invece #define è una macro sostituita meccanicamente dal preprocessore prima della compilazione."
  },
  {
    "id": "M1-32",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Conversione Implicita (Promozione)",
    "difficolta": "Avanzata",
    "domanda": "Considerando il codice seguente, cosa stampa printf e quale flag di GCC occorre aggiungere affinché il compilatore segnali la potenziale perdita di dati nella conversione?",
    "codice": "double x = 7.9;\nint y = x;\nprintf(\"%d\\n\", y);",
    "opzioni": [
      "Stampa 8 (per arrotondamento) e il warning è attivato di default da -Wall",
      "Stampa 7 (per troncamento) e il warning è attivato automaticamente da -Wextra",
      "Stampa 8 (per arrotondamento) e il warning richiede il flag -lm",
      "Stampa 7 (per troncamento silenzioso) e né -Wall né -Wextra lo segnalano: serve -Wconversion"
    ],
    "corretta": 3,
    "spiegazione": "Assegnare un double a un int tronca la parte decimale senza arrotondare (7.9 diventa 7). Questo troncamento silenzioso non viene segnalato né da -Wall né da -Wextra, ma richiede esplicitamente il flag -Wconversion."
  },
  {
    "id": "M1-33",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "Arrotondamento con <math.h>: round, floor, ceil",
    "difficolta": "Avanzata",
    "domanda": "Includendo <math.h>, quali valori vengono stampati dal seguente codice per il numero negativo x = -2.7?",
    "codice": "double x = -2.7;\nprintf(\"%d %.1f %.1f %.1f\\n\", (int)x, round(x), floor(x), ceil(x));",
    "opzioni": [
      "-3 -3.0 -2.0 -3.0",
      "-2 -3.0 -3.0 -2.0",
      "-2 -2.0 -2.0 -3.0",
      "-3 -2.0 -3.0 -2.0"
    ],
    "corretta": 1,
    "spiegazione": "Il cast (int)-2.7 tronca verso lo zero restituendo -2. round(-2.7) arrotonda al più vicino restituendo -3.0. floor(-2.7) arrotonda verso il basso (-infinito) dando -3.0. ceil(-2.7) arrotonda verso l'alto (+infinito) dando -2.0."
  },
  {
    "id": "M1-34",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "6. La Libreria <math.h>",
    "difficolta": "Base",
    "domanda": "Quale accorgimento è necessario per compilare su Linux con GCC un programma C che usa funzioni di <math.h> come sqrt() o sin(), e in che unità lavorano le funzioni trigonometriche?",
    "codice": "",
    "opzioni": [
      "Su Linux con GCC occorre aggiungere il flag -lm per linkare libm; le funzioni trigonometriche lavorano sempre in radianti",
      "Occorre aggiungere il flag -math su qualsiasi sistema operativo inclusi macOS e Clang; le funzioni trigonometriche lavorano in gradi",
      "Basta scrivere #include <math.h> perché libc include sempre tutte le funzioni matematiche; le funzioni lavorano in gradi",
      "Occorre aggiungere -Wconversion; le funzioni trigonometriche accettano indifferentemente gradi o radianti"
    ],
    "corretta": 0,
    "spiegazione": "Su Linux con GCC la libreria matematica libm è separata da libc e richiede -lm al linker (su macOS/Clang invece non serve). Tutte le funzioni trigonometriche di <math.h> (sin, cos, tan) lavorano in radianti."
  },
  {
    "id": "M1-35",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Lezione 3",
    "sezione": "7. Overflow, Underflow, inf e NAN",
    "difficolta": "Avanzata",
    "domanda": "Quale comportamento distingue l'overflow su una variabile int (x = INT_MAX; x + 1) rispetto alle situazioni limite in virgola mobile (double/float)?",
    "codice": "",
    "opzioni": [
      "L'overflow di x + 1 produce nan e viene sempre bloccato in compilazione da -Wall -Wextra",
      "L'overflow di x + 1 è sempre garantito dallo standard C a restituire 0, mentre i float fanno wraparound al valore negativo massimo",
      "Sugli interi con segno è Undefined Behavior (in pratica wraparound a -2147483648, individuabile a runtime con -fsanitize=undefined e evitabile con (long)x + 1); i floating point producono invece inf, -inf, nan (che si propaga) o underflow",
      "Sia sugli interi che sui double l'overflow genera automaticamente inf senza bisogno di flag aggiuntivi"
    ],
    "corretta": 2,
    "spiegazione": "L'overflow su interi con segno è Undefined Behavior (nella pratica wrappa a INT_MIN, senza warning di -Wall -Wextra su variabili runtime, ma rilevabile con -fsanitize=undefined e prevenibile promuovendo a long). In IEEE 754 i floating point producono inf, -inf, nan (che si propaga nei calcoli) o underflow graduale/a zero."
  },
  {
    "id": "M1-36",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Laboratorio 1",
    "sezione": "Come Testare il Codice (Redirezione dei Flussi)",
    "difficolta": "Base",
    "domanda": "Nel Laboratorio 1, quale comando da terminale permette di eseguire il programma compilato 'orbite' facendo sì che le istruzioni scanf leggano i dati dal file 'input1.txt' invece che dalla tastiera?",
    "codice": "",
    "opzioni": [
      "./orbite -i input1.txt",
      "./orbite > input1.txt",
      "gcc orbite.c < input1.txt -o orbite",
      "./orbite < input1.txt"
    ],
    "corretta": 3,
    "spiegazione": "La redirezione dello standard input si esegue con l'operatore '<': il comando ./orbite < input1.txt fornisce al programma il contenuto di input1.txt come flusso di input anziché attendere la digitazione da tastiera."
  },
  {
    "id": "M1-37",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Laboratorio 1",
    "sezione": "Come Testare il Codice (Redirezione dei Flussi)",
    "difficolta": "Intermedia",
    "domanda": "Analizzando il comando di compilazione suggerito nel Laboratorio 1, qual è il significato complessivo dei flag utilizzati?",
    "codice": "gcc -Wall -Wextra -std=c99 orbite.c -o orbite",
    "opzioni": [
      "Compila con il linker matematico attivo (-Wall) e salva il codice preprocessato nello standard C99",
      "Attiva i principali warning del compilatore (-Wall -Wextra), impone la conformità allo standard C99 (-std=c99) e genera l'eseguibile chiamato orbite",
      "Compila includendo i simboli di debug per lldb (-Wall) e testa automaticamente tutti i file di input (.txt)",
      "Disabilita gli errori sui tipi non inizializzati e compila esclusivamente per sistemi macOS ARM64"
    ],
    "corretta": 1,
    "spiegazione": "Nel comando di Laboratorio 1, -Wall e -Wextra attivano i principali avvisi su anomalie o variabili non usate/non inizializzate, -std=c99 seleziona lo standard C99 del linguaggio e -o orbite specifica il nome del file eseguibile di output."
  },
  {
    "id": "M1-38",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Laboratorio 1",
    "sezione": "2. lab1-assignment (Esercitazione Autonoma)",
    "difficolta": "Base",
    "domanda": "Quali sono gli obiettivi dei due esercizi principali del Laboratorio 1 (lab1-demo e lab1-assignment) basati su espressioni, I/O formattato e primi controlli condizionali?",
    "codice": "",
    "opzioni": [
      "orbite.c calcola punto e istante di collisione futura tra due sonde con orbite rettilinee; scontrino.c calcola l'importo scontato con validazione input, scorporo IVA al 22% e suddivisione pro-capite",
      "orbite.c implementa l'allocazione dinamica nello Heap; scontrino.c gestisce il disassemblamento con objdump",
      "orbite.c stampa tabelle ASCII con cicli iterativi; scontrino.c configura i file JSON di VS Code",
      "orbite.c calcola il massimo comun divisore con funzioni ricorsive; scontrino.c verifica l'underflow di DBL_MIN"
    ],
    "corretta": 0,
    "spiegazione": "In Laboratorio 1, lab1-demo (orbite.c) calcola il punto e l'istante spaziotemporale di collisione tra due sonde spaziali con orbite rettilinee, mentre lab1-assignment (scontrino.c) calcola l'importo totale di acquisti scontati con validazione input, scorporo IVA al 22% e suddivisione pro-capite del conto."
  },
  {
    "id": "M2-01",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Il Flusso non Lineare e il Trucco del Salto (Goto)",
    "difficolta": "Base",
    "domanda": "Nel tradurre un costrutto condizionale come `if (x == 5) { x = 10; }` in linguaggio macchina, in che modo il compilatore altera il normale avanzamento del Program Counter (PC)?",
    "codice": "/* Codice sorgente in C */\nint x = 5;\nif (x == 5) {\n    x = 10;\n}",
    "opzioni": [
      "Esegue sempre un salto incondizionato prima del confronto per allocare il blocco sullo Stack",
      "Valuta la condizione con un ciclo di polling fino a quando il registro R1 assume il valore 10",
      "Traduce l'if al contrario generando un confronto seguito da un salto condizionato (es. jne) che aggiorna il PC saltando oltre il blocco quando la condizione è falsa",
      "Elimina il registro Program Counter sostituendolo con le parentesi graffe nella RAM"
    ],
    "corretta": 2,
    "spiegazione": "La CPU non conosce blocchi o parentesi graffe: il compilatore traduce l'if al contrario generando un confronto (cmp) e un salto condizionato (jne - Jump if Not Equal) che carica nel Program Counter l'indirizzo successivo al blocco se la condizione è falsa."
  },
  {
    "id": "M2-02",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Il Teorema di Böhm-Jacopini",
    "difficolta": "Base",
    "domanda": "Cosa garantisce il Teorema di Böhm-Jacopini (1966) in relazione all'istruzione `goto` e ai diagrammi di flusso?",
    "codice": "",
    "opzioni": [
      "Qualsiasi algoritmo computabile può essere espresso usando solo Sequenza (rettangolo), Selezione (rombo) e Iterazione (frecce all'indietro), rendendo superfluo il goto",
      "Il goto è indispensabile per esprimere l'iterazione perché while e for sono limitati a condizioni booleane semplici",
      "Ogni programma strutturato deve contenere almeno un diagramma di flusso generato da software per compilare senza errori",
      "I salti incondizionati all'indietro sono vietati dall'architettura hardware della CPU perché corrompono il Program Counter"
    ],
    "corretta": 0,
    "spiegazione": "Il Teorema di Böhm-Jacopini dimostra che Sequenza, Selezione e Iterazione sono sufficienti per esprimere qualsiasi algoritmo computabile senza perdere potenza computazionale, eliminando la necessità del goto (spaghetti code)."
  },
  {
    "id": "M2-03",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Selezione Multipla Discreta: switch",
    "difficolta": "Intermedia",
    "domanda": "Cosa stampa esattamente il seguente frammento di codice C?",
    "codice": "int scelta = 2;\nswitch (scelta) {\n    case 1:\n        printf(\"A\");\n        break;\n    case 2:\n        printf(\"B\");\n    case 3:\n        printf(\"C\");\n        break;\n    default:\n        printf(\"D\");\n}",
    "opzioni": [
      "B",
      "BC",
      "BCD",
      "Errore di compilazione per assenza di break nel case 2"
    ],
    "corretta": 1,
    "spiegazione": "Per il meccanismo di fall-through dello switch, omettendo il break alla fine del case 2 la CPU prosegue eseguendo le istruzioni del case 3 (stampa 'C') fino a incontrare il break successivo."
  },
  {
    "id": "M2-04",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Vincoli dello switch",
    "difficolta": "Intermedia",
    "domanda": "Quale delle seguenti affermazioni descrive correttamente i vincoli e la natura del costrutto `switch` in C?",
    "codice": "",
    "opzioni": [
      "Può valutare numeri in virgola mobile (double) purché confrontati con valori costanti nei case",
      "Supporta relazioni d'ordine nei rami (es. case >= 18:) ma non il tipo char",
      "Consente di verificare l'uguaglianza su stringhe di testo senza necessità di funzioni ausiliarie",
      "Può valutare solo tipi discreti (int, char, short, long) per uguaglianza e qualsiasi switch può essere riscritto in modo equivalente con if / else if"
    ],
    "corretta": 3,
    "spiegazione": "In C lo switch valuta esclusivamente tipi discreti (int, char, short, long) e solo condizioni di uguaglianza (no double, no stringhe, no relazioni d'ordine). Inoltre non è indispensabile: è equivalente a una cascata di if ed else if."
  },
  {
    "id": "M2-05",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Incremento e Decremento: ++ e --",
    "difficolta": "Intermedia",
    "domanda": "Qual è l'output prodotto dal seguente codice C?",
    "codice": "int i = 4;\nint a = i++;\nint b = ++i;\nprintf(\"%d %d %d\\n\", a, b, i);",
    "opzioni": [
      "4 6 6",
      "5 6 6",
      "4 5 6",
      "5 5 6"
    ],
    "corretta": 0,
    "spiegazione": "L'operatore postfisso i++ restituisce il valore prima dell'incremento (a = 4, poi i diventa 5). L'operatore prefisso ++i incrementa subito i (da 5 a 6) e restituisce il nuovo valore (b = 6). Infine i vale 6."
  },
  {
    "id": "M2-06",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Algoritmo del Massimo e Minimo (Sequenza Fissa)",
    "difficolta": "Intermedia",
    "domanda": "Nel calcolo del massimo e del minimo su una sequenza fissa di 10 numeri interi qualsiasi inseriti da tastiera, perché è rischioso inizializzare `max = 0` invece di assegnargli il primo numero letto?",
    "codice": "",
    "opzioni": [
      "Perché in C una variabile inizializzata a 0 non può essere confrontata con valori negativi nell'operatore >",
      "Perché lo 0 viene interpretato dal ciclo while come valore sentinella di terminazione",
      "Perché se l'utente inserisse solo numeri negativi, nessuno supererebbe 0 e il programma stamperebbe erroneamente 0 come massimo pur non facendo parte della sequenza",
      "Perché occuperebbe memoria nella zona Data invece che nello Stack"
    ],
    "corretta": 2,
    "spiegazione": "Inizializzare max a un valore arbitrario come 0 fallisce se tutti i numeri inseriti sono negativi, poiché 0 resterebbe il massimo pur essendo estraneo ai dati. Inizializzare max e min con il primo elemento garantisce la correttezza indipendentemente dal range."
  },
  {
    "id": "M2-07",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Modificare il Flusso del Ciclo: break e continue",
    "difficolta": "Avanzata",
    "domanda": "Quale valore viene stampato dal seguente programma C?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int i = 0;\n    int somma = 0;\n    while (i < 6) {\n        i++;\n        if (i % 2 == 0) {\n            continue;\n        }\n        somma += i;\n    }\n    printf(\"%d\\n\", somma);\n    return 0;\n}",
    "opzioni": [
      "6",
      "9",
      "12",
      "Il programma entra in un loop infinito perché continue salta il controllo della condizione"
    ],
    "corretta": 1,
    "spiegazione": "continue interrompe solo l'iterazione corrente saltando le righe successive (somma += i) e riportando il flusso alla valutazione di while (i < 6). Poiché i++ precede l'if, vengono sommati i numeri dispari 1, 3 e 5, ottenendo 9."
  },
  {
    "id": "M2-08",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Esercizio 4: Massimo Comun Divisore (MCD)",
    "difficolta": "Avanzata",
    "domanda": "Nell'algoritmo di Euclide a sottrazioni successive riportato sotto, quante iterazioni del ciclo `while` vengono eseguite per `a = 35` e `b = 14`, e cosa succederebbe senza il controllo iniziale se uno dei due input fosse `0` (es. `a = 0, b = 14`)?",
    "codice": "int temp_a = a;\nint temp_b = b;\nwhile (temp_a != temp_b) {\n    if (temp_a > temp_b) {\n        temp_a = temp_a - temp_b;\n    } else {\n        temp_b = temp_b - temp_a;\n    }\n}",
    "opzioni": [
      "2 iterazioni; con a = 0 e b = 14 il ciclo termina subito restituendo 14",
      "4 iterazioni; con a = 0 e b = 14 restituisce 0 dopo una sola sottrazione",
      "3 iterazioni; con a = 0 e b = 14 si verifica una divisione per zero",
      "3 iterazioni; con a = 0 e b = 14 il ciclo diventa infinito perché temp_b = 14 - 0 resta invariato"
    ],
    "corretta": 3,
    "spiegazione": "Con (35, 14) si eseguono 3 iterazioni: (21, 14) -> (7, 14) -> (7, 7), trovando MCD = 7. Se a = 0 e b = 14, temp_b > temp_a è sempre vera e temp_b = 14 - 0 non modifica mai lo stato, causando un loop infinito."
  },
  {
    "id": "M2-09",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 4",
    "sezione": "Esercizio 7: Conversione carattere maiuscolo/minuscolo",
    "difficolta": "Avanzata",
    "domanda": "Analizzando il codice per la conversione da lettera maiuscola a minuscola tramite tabella ASCII, quale ruolo svolge lo spazio prima di `%c` in `scanf(\" %c\", &c)` e come opera l'espressione `c + ('a' - 'A')`?",
    "codice": "char c;\nscanf(\" %c\", &c);\nif (c >= 'A' && c <= 'Z') {\n    char minuscolo = c + ('a' - 'A');\n    printf(\"Lettera minuscola: %c\\n\", minuscolo);\n}",
    "opzioni": [
      "Lo spazio forza la lettura di un intero a 32 bit; ('a' - 'A') vale -32",
      "Lo spazio serve a stampare un carattere vuoto prima dell'input; ('a' - 'A') moltiplica il codice ASCII per 2",
      "Lo spazio consuma eventuali caratteri whitespace residui nel buffer (es. invio); ('a' - 'A') vale 32, ovvero la distanza costante tra maiuscole e minuscole in ASCII",
      "Lo spazio ignora le lettere minuscole in ingresso; ('a' - 'A') converte qualsiasi carattere simbolico in lettera"
    ],
    "corretta": 2,
    "spiegazione": "Nella stringa di formato di scanf, lo spazio prima di %c consuma eventuali whitespace residui (spazi o newline). In ASCII le lettere minuscole seguono le maiuscole a distanza costante di 32 posizioni ('a' - 'A' = 32)."
  },
  {
    "id": "M2-10",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "1.1 Il Ciclo for (Iterazione controllata da contatore)",
    "difficolta": "Base",
    "domanda": "Cosa accade provando a compilare ed eseguire il seguente programma?",
    "codice": "#include <stdio.h>\nint main(void) {\n    for (int i = 2; i <= 10; i += 2) {\n        printf(\"%d \", i);\n    }\n    printf(\"Ultimo: %d\\n\", i);\n    return 0;\n}",
    "opzioni": [
      "Stampa 2 4 6 8 10 Ultimo: 12",
      "Stampa 2 4 6 8 10 Ultimo: 10",
      "Compila ma stampa un garbage value per l'ultimo valore di i",
      "Errore di compilazione perché la variabile i dichiarata nell'intestazione del for è locale al ciclo e non è visibile fuori"
    ],
    "corretta": 3,
    "spiegazione": "La variabile contatore i dichiarata all'interno dell'inizializzazione del ciclo for ha scope locale al blocco del for: al di fuori del ciclo non esiste e farvi riferimento genera un errore di compilazione."
  },
  {
    "id": "M2-11",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "1.2 Il Ciclo do-while (Iterazione post-condizionata)",
    "difficolta": "Base",
    "domanda": "Quale valore viene stampato dal seguente codice C e perché il costrutto `do-while` è preferito al `while` nella validazione dell'input?",
    "codice": "int x = 10;\ndo {\n    x += 5;\n} while (x < 10);\nprintf(\"%d\\n\", x);",
    "opzioni": [
      "Stampa 10; evita l'uso del punto e virgola finale",
      "Stampa 15; essendo post-condizionato esegue il corpo almeno una volta, evitando duplicazioni di scanf o inizializzazioni fittizie nella validazione dell'input",
      "Non stampa nulla e va in loop infinito; garantisce l'esecuzione solo se la condizione è vera all'inizio",
      "Errore di compilazione; la condizione del do-while non può coinvolgere variabili modificate nel corpo"
    ],
    "corretta": 1,
    "spiegazione": "Il do-while valuta la condizione in coda dopo aver eseguito il corpo almeno una volta: quindi x diventa 15 prima del test 15 < 10 (falso). Nella validazione dell'input elimina la necessità di duplicare la scanf o usare valori fittizi."
  },
  {
    "id": "M2-12",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "2.1 Cicli Annidati (Nested Loops)",
    "difficolta": "Intermedia",
    "domanda": "Qual è il valore stampato al termine dell'esecuzione dei seguenti cicli annidati?",
    "codice": "int count = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        count++;\n    }\n}\nprintf(\"%d\\n\", count);",
    "opzioni": [
      "6",
      "9",
      "3",
      "4"
    ],
    "corretta": 0,
    "spiegazione": "Il ciclo interno viene completato interamente per ciascuna iterazione di quello esterno: per i = 1 esegue 1 volta, per i = 2 esegue 2 volte e per i = 3 esegue 3 volte, per un totale di 1 + 2 + 3 = 6 incrementi."
  },
  {
    "id": "M2-13",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "La regola del Block Scope (Scope di Blocco)",
    "difficolta": "Intermedia",
    "domanda": "Considerando le regole di Scope e Lifetime delle variabili dichiarate dentro un blocco `{ ... }`, cosa stampa il seguente codice?",
    "codice": "int s = 0;\nfor (int i = 1; i <= 3; i++) {\n    int acc = 0;\n    acc += i;\n    s = acc;\n}\nprintf(\"%d\\n\", s);",
    "opzioni": [
      "6",
      "0",
      "3",
      "Errore di compilazione perché acc viene ridichiarata a ogni iterazione"
    ],
    "corretta": 2,
    "spiegazione": "Per la regola del Block Scope, la variabile acc dichiarata dentro il corpo del for nasce e muore (viene allocata e rilasciata sullo Stack) a ogni singola iterazione, venendo reinizializzata a 0 ogni volta. Al termine s vale 3."
  },
  {
    "id": "M2-14",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "3.1 Generazione di Numeri Pseudo-Casuali",
    "difficolta": "Intermedia",
    "domanda": "Applicando la formula generale vista a lezione per generare un intero pseudo-casuale nell'intervallo chiuso `[a, b]` (estremi inclusi), quale espressione genera un numero intero compreso tra `-5` e `10` inclusi?",
    "codice": "",
    "opzioni": [
      "-5 + rand() % 15",
      "-5 + rand() % 16",
      "-5 + rand() % 10",
      "rand() % 16 - 4"
    ],
    "corretta": 1,
    "spiegazione": "La formula generale per [a, b] è a + rand() % (b - a + 1). Con a = -5 e b = 10 si ha b - a + 1 = 10 - (-5) + 1 = 16, quindi -5 + rand() % 16, che mappa i resti [0, 15] in [-5, 10]."
  },
  {
    "id": "M2-15",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "3.1 Generazione di Numeri Pseudo-Casuali",
    "difficolta": "Avanzata",
    "domanda": "Nella generazione di numeri pseudo-casuali in C, perché scrivere `double u = rand() / RAND_MAX;` è un bug per ottenere un reale in `[0, 1]` e cosa succede invocando `srand(time(NULL))` dentro un ciclo `for` eseguito in meno di un secondo?",
    "codice": "",
    "opzioni": [
      "rand() / RAND_MAX restituisce un valore superiore a 1; chiamare srand() nel ciclo migliora l'entropia",
      "rand() / RAND_MAX genera un errore di compilazione senza <math.h>; chiamare srand() nel ciclo azzera il contatore del for",
      "RAND_MAX è un float quindi tronca il risultato a un intero; srand() nel ciclo provoca un crash di runtime",
      "rand() / RAND_MAX è una divisione tra interi che vale quasi sempre 0 (serve il cast (double)); invocare srand(time(NULL)) più volte nello stesso secondo reimposta lo stesso seme ripetendo la stessa sequenza iniziale"
    ],
    "corretta": 3,
    "spiegazione": "Sia rand() che RAND_MAX sono interi, quindi la loro divisione intera dà 0 quasi sempre (1 solo se rand() == RAND_MAX): occorre (double) rand() / RAND_MAX. Inoltre srand(time(NULL)) va invocata una sola volta prima dei cicli perché time(NULL) varia di secondo in secondo."
  },
  {
    "id": "M2-16",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "Compilazione ed esecuzione in LLDB",
    "difficolta": "Base",
    "domanda": "Dopo aver compilato un programma con i simboli di debug (`clang -g -Wall programma.c -o programma`) e avviato `lldb ./programma`, quale sequenza di comandi permette nell'ordine di: mettere un breakpoint su `main`, avviare l'esecuzione, avanzare di una riga senza entrare nelle funzioni chiamate (Step Over) e stampare tutte le variabili locali attive sullo Stack?",
    "codice": "",
    "opzioni": [
      "b main -> r -> n -> v",
      "b main -> r -> s -> p",
      "s main -> c -> n -> v",
      "b main -> c -> s -> q"
    ],
    "corretta": 0,
    "spiegazione": "In LLDB: b main imposta il breakpoint su main, r (run) avvia il programma, n (next) esegue Step Over senza entrare nelle funzioni chiamate, e v (frame variable) stampa tutte le variabili locali attive nello Stack."
  },
  {
    "id": "M2-17",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "Codice di esempio per la sessione di Debug",
    "difficolta": "Avanzata",
    "domanda": "Nel seguente programma tratto dalla sessione di debug, l'accumulatore `somma = 0` e la condizione `j < i` sono corretti, ma resta un bug logico sul flag `is_prime`. Quale valore stampa il programma per `limit = 7`?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int limit = 7;\n    int somma = 0;\n    int is_prime = 1;\n    for (int i = 2; i <= limit; i++) {\n        for (int j = 2; j < i; j++) {\n            if (i % j == 0) {\n                is_prime = 0;\n                break;\n            }\n        }\n        if (is_prime) {\n            somma += i;\n        }\n    }\n    printf(\"%d\\n\", somma);\n    return 0;\n}",
    "opzioni": [
      "17",
      "10",
      "5",
      "0"
    ],
    "corretta": 2,
    "spiegazione": "Poiché is_prime = 1 è dichiarato fuori dal ciclo esterno e non viene mai resettato a ogni iterazione, i = 2 e i = 3 vengono sommati (somma = 5). Quando i = 4 imposta is_prime = 0, il flag resta 0 anche per i = 5, 6 e 7."
  },
  {
    "id": "M2-18",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "Esercizio 5: Cornice quadrata vuota di asterischi",
    "difficolta": "Intermedia",
    "domanda": "Per stampare una cornice quadrata vuota di lato `lato` (con indici di riga `i` e colonna `j` da `0` a `lato - 1`), quale condizione seleziona esattamente tutte e sole le celle del bordo esterno?",
    "codice": "for (int i = 0; i < lato; i++) {\n    for (int j = 0; j < lato; j++) {\n        if (/* CONDIZIONE */) {\n            printf(\"* \");\n        } else {\n            printf(\"  \");\n        }\n    }\n    printf(\"\\n\");\n}",
    "opzioni": [
      "i == 0 && i == lato - 1 && j == 0 && j == lato - 1",
      "i == 0 || i == lato - 1 || j == 0 || j == lato - 1",
      "i == 1 || i == lato || j == 1 || j == lato",
      "(i == 0 || i == lato - 1) && (j == 0 || j == lato - 1)"
    ],
    "corretta": 1,
    "spiegazione": "Una cella appartiene al bordo esterno se si trova sulla prima riga (i == 0), oppure sull'ultima riga (i == lato - 1), oppure sulla prima colonna (j == 0), oppure sull'ultima colonna (j == lato - 1). L'AND logico selezionerebbe solo i 4 angoli."
  },
  {
    "id": "M2-19",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 5",
    "sezione": "Esercizio 10: Simulatore di Tiro al Bersaglio (Gioco interattivo)",
    "difficolta": "Intermedia",
    "domanda": "Nel simulatore di tiro al bersaglio (massimo 8 tiri oppure raggiungimento di almeno 30 punti), perché la condizione del ciclo `while` usa `&&` (`while (tiri < 8 && punteggio_totale < 30)`) invece di `||`?",
    "codice": "while (tiri < 8 && punteggio_totale < 30) {\n    bersaglio = 1 + rand() % 10;\n    tiri++;\n    if (bersaglio > 3) {\n        punteggio_totale += bersaglio;\n    }\n}",
    "opzioni": [
      "Perché in C l'operatore || non può combinare due disuguaglianze numeriche",
      "Perché con || il ciclo non partirebbe mai essendo tiri = 0 e punteggio_totale = 0",
      "Perché con && il ciclo si ferma solo quando entrambe le condizioni diventano contemporaneamente false",
      "Perché il ciclo deve continuare finché entrambi i limiti non sono stati ancora raggiunti; con || continuerebbe oltre i 30 punti fino a 8 tiri, o oltre gli 8 tiri finché non raggiunge 30 punti"
    ],
    "corretta": 3,
    "spiegazione": "Per terminare non appena si raggiunge una delle due soglie (8 tiri o 30 punti), la condizione di permanenza nel ciclo è la negazione logica della terminazione: entrambe devono restare sotto soglia (tiri < 8 && punteggio_totale < 30)."
  },
  {
    "id": "M2-20",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "1.2 Dichiarazione e Layout in RAM",
    "difficolta": "Base",
    "domanda": "Dove vengono allocate le celle di un array statico dichiarato dentro una funzione (es. `int voti[5];`) e qual è il significato fisico dell'indice che parte da `0`?",
    "codice": "",
    "opzioni": [
      "Sono allocate in modo contiguo nello Stack e l'indice rappresenta l'offset (scostamento) rispetto all'indirizzo base dell'array, permettendo l'accesso in tempo costante",
      "Sono allocate in modo sparso nell'Heap e la CPU scorre la memoria dall'inizio a ogni accesso",
      "Sono allocate nel segmento Text e l'indice 0 indica il numero di byte totali dell'array",
      "Sono allocate nello Stack con controllo automatico a run-time che blocca gli accessi a voti[5]"
    ],
    "corretta": 0,
    "spiegazione": "Un array statico locale risiede in celle contigue nello Stack. L'indice è uno scostamento (offset) dall'indirizzo base (il primo elemento ha offset 0), così la CPU calcola ogni indirizzo in tempo costante; l'accesso out-of-bounds non è bloccato a run-time ma è Undefined Behavior."
  },
  {
    "id": "M2-21",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "1.3 Inizializzazione e Uso di #define N",
    "difficolta": "Intermedia",
    "domanda": "Cosa garantisce lo standard C riguardo ai valori di `a[3]` e `b[0]` nel seguente frammento dichiarato all'interno del `main`?",
    "codice": "int a[5] = {10, 20};\nint b[5];\nprintf(\"%d %d\\n\", a[3], b[0]);",
    "opzioni": [
      "Sia a[3] che b[0] valgono sicuramente 0 perché il C azzera sempre tutti gli array locali",
      "a[3] vale 20 (copia dell'ultimo elemento specificato) e b[0] vale 0",
      "a[3] vale sicuramente 0 per via dell'inizializzazione parziale, mentre b[0] contiene un garbage value imprevedibile (Undefined Behavior)",
      "Il compilatore segnala errore su int a[5] = {10, 20}; perché mancano tre elementi nella lista"
    ],
    "corretta": 2,
    "spiegazione": "In C un'inizializzazione parziale ({10, 20}) azzera automaticamente tutti gli elementi rimanenti dell'array. Al contrario, un array locale non inizializzato (b[5]) contiene residui casuali nello Stack (garbage value), causando Undefined Behavior in lettura."
  },
  {
    "id": "M2-22",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "1.4 La dimensione di un Array: L’operatore sizeof",
    "difficolta": "Avanzata",
    "domanda": "Perché l'espressione `sizeof(voti) / sizeof(voti[0])` restituisce correttamente il numero di elementi `5` dentro il `main` dove `int voti[5]` è dichiarato, ma fallisce se eseguita all'interno di una funzione a cui `voti` viene passato come parametro?",
    "codice": "void stampa_dim(int arr[]) {\n    printf(\"%zu\\n\", sizeof(arr) / sizeof(arr[0]));\n}\nint main(void) {\n    int voti[5] = {0};\n    printf(\"%zu\\n\", sizeof(voti) / sizeof(voti[0]));\n    stampa_dim(voti);\n    return 0;\n}",
    "opzioni": [
      "Perché sizeof è valutato a run-time solo nel main e restituisce sempre 0 nelle funzioni secondarie",
      "Perché passando un array a una funzione avviene l'Array Decay: il parametro decade a semplice puntatore e sizeof(arr) restituisce la dimensione del puntatore (8 byte su sistemi a 64 bit) anziché dell'intero array",
      "Perché l'operatore %zu funziona solo con array di tipo double fuori dal main",
      "Perché le funzioni non possono accedere a elementi dello Stack appartenenti ad altre funzioni"
    ],
    "corretta": 1,
    "spiegazione": "Nello stesso scope della dichiarazione, sizeof(voti) restituisce i byte totali dell'array (es. 20). Quando l'array è passato a una funzione, decade a puntatore (Array Decay) e sizeof restituisce la dimensione del puntatore (8 byte su 64-bit), impedendo di risalire alla lunghezza."
  },
  {
    "id": "M2-23",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "2.2 Algoritmo: Calcolo della Media",
    "difficolta": "Base",
    "domanda": "Cosa stampa esattamente il seguente programma C?",
    "codice": "#include <stdio.h>\nint main(void) {\n    int voti[4] = {25, 28, 30, 27};\n    int somma = 0;\n    for (int i = 0; i < 4; i++) {\n        somma += voti[i];\n    }\n    double media = somma / 4;\n    printf(\"%.2f\\n\", media);\n    return 0;\n}",
    "opzioni": [
      "27.50",
      "27.0",
      "28.00",
      "27.00"
    ],
    "corretta": 3,
    "spiegazione": "La somma è 110. Poiché manca il cast (double) su somma, l'espressione somma / 4 esegue una divisione intera che tronca 27.5 a 27, poi assegnato al double media e stampato con %.2f come 27.00."
  },
  {
    "id": "M2-24",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "2.3 La Prima Vera Dimostrazione del Valore degli Array: la Seconda Passata",
    "difficolta": "Intermedia",
    "domanda": "Quale operazione tra le seguenti dimostra il vantaggio strutturale dell'array rispetto alla lettura sequenziale con una singola variabile scalare in un ciclo `while`, e perché il confronto `voti[i] > media` funziona senza cast esplicito?",
    "codice": "",
    "opzioni": [
      "Stampare quali voti superano la media dopo averla calcolata (seconda passata); voti[i] (int) viene promosso automaticamente a double dal compilatore prima del confronto con media",
      "Calcolare la somma e il massimo dei voti letti; voti[i] viene troncato automaticamente al valore intero di media",
      "Validare che ogni voto sia compreso tra 18 e 30; la seconda passata richiede necessariamente che l'array sia ordinato",
      "Contare quanti voti vengono inseriti dall'utente; il confronto funziona solo se media è dichiarata int"
    ],
    "corretta": 0,
    "spiegazione": "Con variabili scalari ogni dato viene perso subito dopo la lettura, rendendo impossibile una seconda passata per confrontare i singoli voti con la media finale. Nel confronto voti[i] > media, il compilatore promuove automaticamente l'int voti[i] a double."
  },
  {
    "id": "M2-25",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "3.1 Algoritmo: Ricerca Lineare (Sequential Search)",
    "difficolta": "Intermedia",
    "domanda": "Nel seguente codice di ricerca lineare con indice sentinella `-1`, è stata omessa l'istruzione `break`. Qual è il valore stampato in output?",
    "codice": "int arr[6] = {4, 7, 2, 7, 9, 7};\nint target = 7;\nint indice = -1;\nfor (int i = 0; i < 6; i++) {\n    if (arr[i] == target) {\n        indice = i;\n    }\n}\nprintf(\"%d\\n\", indice);",
    "opzioni": [
      "1",
      "-1",
      "5",
      "3"
    ],
    "corretta": 2,
    "spiegazione": "Senza il break, il ciclo non si arresta alla prima occorrenza (indice 1), ma prosegue fino alla fine dell'array sovrascrivendo indice a ogni corrispondenza (1 -> 3 -> 5), stampando quindi l'indice dell'ultima occorrenza (5)."
  },
  {
    "id": "M2-26",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "3.2 Algoritmo: Massimo e Minimo su Array",
    "difficolta": "Intermedia",
    "domanda": "Qual è l'output del seguente programma per la ricerca del massimo e della sua posizione?",
    "codice": "int a[5] = {-12, -5, -20, -5, -8};\nint max = a[0];\nint pos_max = 0;\nfor (int i = 1; i < 5; i++) {\n    if (a[i] > max) {\n        max = a[i];\n        pos_max = i;\n    }\n}\nprintf(\"%d %d\\n\", max, pos_max);",
    "opzioni": [
      "-5 3",
      "-5 1",
      "-12 0",
      "0 0"
    ],
    "corretta": 1,
    "spiegazione": "Inizializzando max = a[0] (-12) e partendo da i = 1, a[1] = -5 aggiorna max a -5 e pos_max a 1. Per i = 3, la condizione stretta -5 > -5 è falsa, quindi pos_max rimane 1 (prima occorrenza del massimo)."
  },
  {
    "id": "M2-27",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "Esercizio 1: Stampa dell’Array al Contrario",
    "difficolta": "Avanzata",
    "domanda": "Dato un array `int arr[N];`, quale intestazione di ciclo `for` stampa correttamente tutti gli `N` elementi in ordine inverso senza accedere fuori dai limiti (out-of-bounds) e senza saltare elementi?",
    "codice": "",
    "opzioni": [
      "for (int i = N; i >= 0; i--)",
      "for (int i = N - 1; i > 0; i--)",
      "for (int i = N; i > 0; i--)",
      "for (int i = N - 1; i >= 0; i--)"
    ],
    "corretta": 3,
    "spiegazione": "Gli indici validi vanno da 0 a N - 1. Partire da i = N accederebbe ad arr[N] (out-of-bounds), mentre fermarsi a i > 0 escluderebbe il primo elemento arr[0]. Solo i = N - 1; i >= 0; i-- copre tutti gli indici validi al contrario."
  },
  {
    "id": "M2-28",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 6",
    "sezione": "Esercizio 9: Contare le Occorrenze di un Valore",
    "difficolta": "Intermedia",
    "domanda": "Quale differenza algoritmica distingue la ricerca lineare con indice sentinella dal conteggio di tutte le occorrenze di un valore `target` in un array di `N` elementi?",
    "codice": "",
    "opzioni": [
      "Nel conteggio delle occorrenze non si usa break quando si trova una corrispondenza, perché occorre scorrere l'intero array incrementando un contatore inizializzato a 0",
      "Nel conteggio delle occorrenze il ciclo deve partire sempre da i = 1 anziché da i = 0",
      "Nel conteggio delle occorrenze il contatore va inizializzato a -1 come sentinella",
      "Nel conteggio delle occorrenze è necessario allocare un secondo array per salvare i duplicati"
    ],
    "corretta": 0,
    "spiegazione": "Mentre la ricerca della prima occorrenza termina subito con break appena trova il target, il conteggio delle occorrenze deve visitare tutte le celle da 0 a N - 1 senza interruzioni, incrementando un contatore partito da 0."
  },
  {
    "id": "M2-29",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "1.1 Perché il copia-incolla è il male",
    "difficolta": "Base",
    "domanda": "Quale principio dell'Ingegneria del Software viene violato replicando più volte nel `main` lo stesso algoritmo (ad esempio la ricerca del massimo su tre array diversi) e come vi rimedia il paradigma procedurale?",
    "codice": "",
    "opzioni": [
      "Il principio LIFO; il paradigma procedurale lo risolve salvando i risultati in variabili globali",
      "Il principio ASCII; il paradigma procedurale lo risolve usando macro #define al posto dei cicli",
      "Il principio DRY (Don't Repeat Yourself); il paradigma procedurale isola la logica in una funzione riutilizzabile tramite astrazione della sua interfaccia",
      "Il principio di Allineamento; il paradigma procedurale lo risolve duplicando solo le firme delle funzioni"
    ],
    "corretta": 2,
    "spiegazione": "Duplicare codice viola il principio DRY (Don't Repeat Yourself), rendendo difficile correggere eventuali bug (come gli off-by-one) in tutte le copie. Le funzioni applicano l'astrazione isolando l'implementazione dietro un'interfaccia riutilizzabile."
  },
  {
    "id": "M2-30",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "Prototipi e Definizioni",
    "difficolta": "Base",
    "domanda": "Quale affermazione sui prototipi di funzione (dichiarazioni anticipate) e sull'istruzione `return` in C è corretta?",
    "codice": "",
    "opzioni": [
      "Nel prototipo è obbligatorio indicare gli stessi identici nomi dei parametri usati nella definizione della funzione",
      "Il prototipo informa il compilatore (che legge dall'alto verso il basso) di nome, tipo di ritorno e tipi dei parametri prima della definizione; nel prototipo i nomi dei parametri sono facoltativi",
      "Una funzione dichiarata con tipo di ritorno void non può mai contenere l'istruzione return;",
      "Una funzione con tipo di ritorno int può omettere l'istruzione return se stampa il risultato con printf"
    ],
    "corretta": 1,
    "spiegazione": "Poiché il compilatore analizza il file dall'alto verso il basso, il prototipo dichiara l'interfaccia prima che la funzione sia definita; al compilatore bastano i tipi dei parametri (i nomi sono facoltativi). Per funzioni non-void il return con valore coerente è obbligatorio, mentre nelle void return; è facoltativo per uscita anticipata."
  },
  {
    "id": "M2-31",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "3.2 Passaggio per Valore (Copia)",
    "difficolta": "Intermedia",
    "domanda": "Che cosa stampa il seguente programma C?",
    "codice": "#include <stdio.h>\nint modifica(int a, int b) {\n    a = a + b;\n    b = a * 2;\n    return a;\n}\nint main(void) {\n    int x = 3, y = 4;\n    int z = modifica(x, y);\n    printf(\"%d %d %d\\n\", x, y, z);\n    return 0;\n}",
    "opzioni": [
      "7 14 7",
      "7 4 7",
      "3 14 7",
      "3 4 7"
    ],
    "corretta": 3,
    "spiegazione": "In C il passaggio dei parametri scalari avviene sempre per valore: x e y (parametri attuali) vengono copiati nei parametri formali a e b nello Stack Frame di modifica. Le modifiche ad a e b non alterano x e y nel main, mentre il valore restituito (7) viene assegnato a z."
  },
  {
    "id": "M2-32",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "3.3 Scope Locale (Block Scope)",
    "difficolta": "Intermedia",
    "domanda": "Perché due funzioni distinte `funzioneA` e `funzioneB` possono dichiarare entrambe una variabile locale chiamata `valore` senza generare conflitti, a differenza dell'uso di una variabile globale?",
    "codice": "",
    "opzioni": [
      "Perché le variabili locali delle due funzioni risiedono in aree di memoria fisicamente distinte nei rispettivi Stack Frame, mentre una variabile globale è condivisa e modificabile da qualsiasi funzione rendendo lo stato imprevedibile",
      "Perché le variabili locali vengono salvate nel segmento Text in sola lettura",
      "Perché il compilatore rinomina automaticamente la seconda variabile in valore_2 nello Stack globale del main",
      "Perché solo il main può accedere alle variabili locali delle altre funzioni"
    ],
    "corretta": 0,
    "spiegazione": "Ogni funzione opera nel proprio scope locale all'interno di uno Stack Frame separato: variabili omonime in funzioni diverse occupano indirizzi distinti e non collidono. Le variabili globali invece rompono l'incapsulamento esponendo lo stato a effetti collaterali difficili da debuggare."
  },
  {
    "id": "M2-33",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "4.1 Organizzazione della RAM",
    "difficolta": "Intermedia",
    "domanda": "Nell'organizzazione della RAM per un programma in esecuzione, quale differenza sussiste tra i segmenti `Data` e `BSS`?",
    "codice": "",
    "opzioni": [
      "Data contiene le istruzioni macchina della CPU, mentre BSS contiene i record di attivazione delle funzioni",
      "Data è destinato all'allocazione dinamica manuale, mentre BSS è gestito con politica LIFO",
      "Data memorizza le variabili globali e statiche esplicitamente inizializzate, mentre BSS memorizza quelle non inizializzate che il Sistema Operativo azzera automaticamente all'avvio",
      "Data cresce verso indirizzi di memoria più bassi, mentre BSS cresce verso indirizzi più alti"
    ],
    "corretta": 2,
    "spiegazione": "La RAM di un processo si divide in Text (codice macchina), Data (variabili globali/statiche inizializzate esplicitamente), BSS (globali/statiche non inizializzate, azzerate dal SO all'avvio), Heap (allocazione dinamica manuale) e Stack (LIFO per le funzioni)."
  },
  {
    "id": "M2-34",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "4.2 Lo Stack Frame (Record di Attivazione)",
    "difficolta": "Avanzata",
    "domanda": "Quali informazioni contiene uno Stack Frame (Record di Attivazione) al momento dell'invocazione di una funzione e cosa accade alla sua memoria quando la funzione termina con `return`?",
    "codice": "",
    "opzioni": [
      "Contiene solo le variabili locali; al return vengono spostate nell'Heap per evitare di perderle",
      "Contiene i parametri passati, l'indirizzo di ritorno, il puntatore al vecchio frame e le variabili locali; al return il frame viene rimosso (Pop) invalidando immediatamente lo spazio occupato",
      "Contiene esclusivamente i registri RAX e RIP; al return il Sistema Operativo azzera l'intera RAM del programma",
      "Contiene l'elenco dei prototipi del file sorgente; al return lo Stack cresce verso indirizzi più alti per conservare i dati"
    ],
    "corretta": 1,
    "spiegazione": "Ogni Stack Frame contiene parametri, indirizzo di ritorno, puntatore al frame precedente e variabili locali. Al termine della funzione (return), il frame viene rimosso con un'operazione di Pop e lo spazio torna disponibile, invalidando le variabili locali."
  },
  {
    "id": "M2-35",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "4.3 Allineamento e Padding a 16 Byte",
    "difficolta": "Avanzata",
    "domanda": "Su un'architettura moderna a 64 bit, se una funzione dichiara una sola variabile locale di tipo `int` (4 byte), in che modo e quando viene stabilita la dimensione effettiva del suo Stack Frame?",
    "codice": "",
    "opzioni": [
      "A run-time dal Sistema Operativo, che alloca esattamente 4 byte senza alcuno spreco",
      "A run-time dal debugger LLDB, che aggiunge 4 byte di padding",
      "A tempo di compilazione viene arrotondata a 8 byte per evitare lo scontro con il segmento BSS",
      "A tempo di compilazione il compilatore calcola la dimensione delle variabili e aggiunge 12 byte vuoti di padding per allineare lo Stack Frame a un multiplo di 16 byte"
    ],
    "corretta": 3,
    "spiegazione": "A tempo di compilazione il compilatore conosce la dimensione di ogni variabile grazie ai tipi del C e inserisce byte di padding (12 byte per un solo int da 4 byte) per allineare ogni Stack Frame a multipli di 16 byte, ottimizzando i bus hardware a 64 bit."
  },
  {
    "id": "M2-36",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "4.4 I Registri RSP e RBP",
    "difficolta": "Avanzata",
    "domanda": "Nel codice assembly x86-64 generato per una funzione, qual è la funzione della coppia di registri `RSP` e `RBP` e delle istruzioni di prologo `push rbp` / `mov rbp, rsp`?",
    "codice": "somma:\n    push rbp\n    mov rbp, rsp\n    add edi, esi\n    mov eax, edi\n    pop rbp\n    ret",
    "opzioni": [
      "RSP punta costantemente alla cima dello Stack (spostandosi a ogni push/pop), mentre RBP viene salvato e fissato come base stabile del frame corrente per indirizzare le variabili locali tramite offset; eax ospita il valore di ritorno",
      "RBP punta sempre al segmento Text e RSP contiene il valore di ritorno restituito da ret",
      "push rbp salva l'indirizzo di ritorno della funzione chiamante, mentre mov rbp, rsp cancella le variabili locali",
      "RSP rimane fisso per tutta la durata del programma, mentre RBP cresce verso indirizzi più alti a ogni push"
    ],
    "corretta": 0,
    "spiegazione": "RSP (Stack Pointer) segue dinamicamente la cima dello Stack, mentre RBP (Base Pointer) funge da riferimento fisso per lo Stack Frame corrente (salvato il vecchio RBP con push rbp e impostato con mov rbp, rsp). Il risultato viene restituito in EAX/RAX."
  },
  {
    "id": "M2-37",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "Esercizio 9: Verifica ordinamento",
    "difficolta": "Intermedia",
    "domanda": "Cosa restituiscono rispettivamente le chiamate `is_ordinato(a1, 5)` su `a1 = {1, 3, 5, 5, 8}` e `is_ordinato(a2, 5)` su `a2 = {1, 3, 2, 5, 8}`, e perché il ciclo `for` parte da `i = 1`?",
    "codice": "int is_ordinato(const int arr[], int dim) {\n    for (int i = 1; i < dim; i++) {\n        if (arr[i] < arr[i - 1]) {\n            return 0;\n        }\n    }\n    return 1;\n}",
    "opzioni": [
      "0 e 0; parte da i = 1 perché il primo elemento non è mai ordinato",
      "1 e 1; parte da i = 1 perché arr[0] è gestito come sentinella",
      "1 e 0; parte da i = 1 perché confronta arr[i] con arr[i - 1] e partendo da 0 accederebbe fuori dai limiti ad arr[-1]",
      "0 e 1; il qualificatore const impedisce il confronto con arr[i - 1]"
    ],
    "corretta": 2,
    "spiegazione": "La funzione verifica l'ordine non decrescente: su a1 (dove 5 < 5 è falso) il ciclo termina restituendo 1; su a2, per i = 2 trova 2 < 3 e restituisce subito 0. Il ciclo parte da i = 1 per non leggere arr[-1] alla prima iterazione."
  },
  {
    "id": "M2-38",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Lezione 7",
    "sezione": "Esercizio 10: Smoothing Lineare 1D",
    "difficolta": "Avanzata",
    "domanda": "Data l'implementazione della funzione `smooth1d` (media mobile a 3 elementi con copia dei bordi), quali valori assumono `segnale_filtrato[1]` e `segnale_filtrato[2]` dopo l'esecuzione?",
    "codice": "void smooth1d(const double sorgente[], double destinazione[], int dim) {\n    if (dim < 1) return;\n    destinazione[0] = sorgente[0];\n    if (dim > 1) {\n        destinazione[dim - 1] = sorgente[dim - 1];\n    }\n    for (int i = 1; i < dim - 1; i++) {\n        destinazione[i] = (sorgente[i - 1] + sorgente[i] + sorgente[i + 1]) / 3.0;\n    }\n}\n/* Nel main: */\ndouble segnale[5] = {10.0, 20.0, 15.0, 30.0, 25.0};\ndouble segnale_filtrato[5];\nsmooth1d(segnale, segnale_filtrato, 5);",
    "opzioni": [
      "20.00 e 15.00",
      "15.00 e 21.67 (cioè 65.0 / 3.0)",
      "15.00 e 23.33 (cioè 70.0 / 3.0)",
      "10.00 e 21.67 (cioè 65.0 / 3.0)"
    ],
    "corretta": 1,
    "spiegazione": "Per gli elementi intermedi (da i = 1 a dim - 2): destinazione[1] = (10.0 + 20.0 + 15.0) / 3.0 = 45.0 / 3.0 = 15.00; destinazione[2] = (20.0 + 15.0 + 30.0) / 3.0 = 65.0 / 3.0 ≈ 21.67. Il qualificatore const protegge sorgente da modifiche accidentali."
  },
  {
    "id": "M2-39",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Laboratorio 2",
    "sezione": "2. lab2-assignment (Esercitazione Autonoma)",
    "difficolta": "Intermedia",
    "domanda": "Nel Laboratorio 2, l'esercitazione autonoma 'Codice del Caveau' (`caveau.c`) propone un algoritmo di decodifica numerica basato sulla scomposizione di cifre decimali e sulla verifica di relazioni algebriche sequenziali. Quali costrutti mira specificamente a consolidare secondo la scheda del laboratorio?",
    "codice": "",
    "opzioni": [
      "L'allineamento a 16 byte degli Stack Frame e i registri RBP/RSP",
      "La dichiarazione di array statici bidimensionali e l'operatore sizeof",
      "La separazione tra prototipi e definizioni di funzioni ricorsive",
      "L'uso dei cicli nidificati e delle strutture di controllo iterative e condizionali per la scomposizione numerica"
    ],
    "corretta": 3,
    "spiegazione": "Come indicato nella pagina di Laboratorio 2, la sessione applica costrutti iterativi (while, for, do-while) e strutture condizionali; in particolare caveau.c consolida i cicli nidificati e la scomposizione numerica delle cifre decimali."
  },
  {
    "id": "M2-40",
    "modulo": "Modulo 2: Controllo, Array e Stack",
    "lezione": "Laboratorio 3",
    "sezione": "2. lab3-assignment (Esercitazione Autonoma)",
    "difficolta": "Intermedia",
    "domanda": "Nel Laboratorio 3, quale combinazione di competenze del corso viene consolidata attraverso l'esercitazione autonoma 'Analizzatore Genetico' (`dna_mutazioni.c`) per analizzare una sequenza di basi azotate e individuare la sequenza crescente massima (run)?",
    "codice": "",
    "opzioni": [
      "L'uso avanzato dei cicli for, la scansione condizionale di array statici e le mutazioni pseudo-casuali controllate tramite seed",
      "La compilazione con flag -g per il debugging di variabili globali nel segmento BSS",
      "La simulazione fisica discreta nel tempo a intervalli costanti Δt = 0.1 secondi senza array",
      "Il passaggio per valore di funzioni senza parametri con istruzione goto"
    ],
    "corretta": 0,
    "spiegazione": "La pagina del Laboratorio 3 specifica che la sessione consolida cicli for avanzati, elaborazione/scansione condizionale di array statici e generazione pseudo-casuale controllata tramite seed, applicati in dna_mutazioni.c per la ricerca della sequenza crescente massima (run) e la verifica delle distribuzioni di probabilità delle mutazioni."
  },
  {
    "id": "M3-01",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "1.1 Oltre l’illusione delle variabili",
    "difficolta": "Base",
    "domanda": "Nella traduzione da codice C ad Assembly x86-64 di una variabile locale come `int x = 42;`, come viene identificata e acceduta la variabile dalla CPU?",
    "codice": "",
    "opzioni": [
      "Attraverso una tabella simbolica mantenuta dinamicamente nello Heap",
      "Tramite una coordinata (offset) calcolata rispetto alla base dello stack frame (`rbp`), ad esempio `[rbp-4]`",
      "Mediante il nome testuale della variabile salvato in un registro dedicato della CPU",
      "Usando un puntatore implicito allocato nel segmento RoData"
    ],
    "corretta": 1,
    "spiegazione": "A livello macchina l'identificatore `x` non esiste più: la RAM è una sequenza lineare di byte e il compilatore sostituisce il nome con un offset relativo alla base dello stack frame (`rbp`), come `DWORD PTR [rbp-4]`."
  },
  {
    "id": "M3-02",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "Trappola sintattica",
    "difficolta": "Intermedia",
    "domanda": "Quali variabili e con quali tipi vengono dichiarate dalla seguente istruzione in C?",
    "codice": "int* p, q;",
    "opzioni": [
      "Due puntatori a intero (`p` e `q`)",
      "Un errore di compilazione perché l'asterisco deve essere separato da `int`",
      "Un puntatore a intero (`p`) e una normale variabile intera (`q`)",
      "Una variabile intera (`p`) e un puntatore a intero (`q`)"
    ],
    "corretta": 2,
    "spiegazione": "In C l'asterisco `*` si lega esclusivamente all'identificatore immediatamente successivo: `p` è quindi di tipo `int *`, mentre `q` è un semplice `int`. La best practice raccomanda di dichiarare un solo puntatore per riga."
  },
  {
    "id": "M3-03",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "1.2 Dichiarazione e interpretazione dei puntatori",
    "difficolta": "Intermedia",
    "domanda": "Su un'architettura a 64 bit, considerando le dichiarazioni `char *pc = &c;` e `double *pd = &d;`, quale affermazione descrive correttamente la memoria occupata dai puntatori e il ruolo del tipo?",
    "codice": "",
    "opzioni": [
      "Sia `pc` che `pd` occupano esattamente 8 byte, mentre il tipo indica al compilatore quanti byte leggere/scrivere all'indirizzo puntato e come interpretarli",
      "`pc` occupa 1 byte e `pd` occupa 8 byte, rispecchiando la dimensione dei rispettivi tipi puntati",
      "`pc` occupa 4 byte e `pd` occupa 8 byte per vincoli di allineamento dello Stack Frame",
      "La dimensione di un puntatore cambia a run-time in base al valore dell'indirizzo memorizzato"
    ],
    "corretta": 0,
    "spiegazione": "Su architetture a 64 bit qualsiasi variabile puntatore memorizza un indirizzo da 64 bit (8 byte). La tipizzazione (`char *` vs `double *`) serve al compilatore per sapere quanti byte consecutivi leggere/scrivere (1 vs 8) e con quale schema interpretarli (es. IEEE 754)."
  },
  {
    "id": "M3-04",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "Come individuare il crash con il Debugger (LLDB)",
    "difficolta": "Base",
    "domanda": "Durante una sessione di debug con LLDB su un eseguibile compilato con `gcc -g`, quale comando permette di ispezionare l'intera catena di chiamate a funzione nello Stack che ha portato a un arresto per `EXC_BAD_ACCESS`?",
    "codice": "",
    "opzioni": [
      "`run` (o `r`)",
      "`quit` (o `q`)",
      "`stackframe`",
      "`backtrace` (o `bt`)"
    ],
    "corretta": 3,
    "spiegazione": "Dopo aver eseguito il programma con `run` e intercettato il crash, il comando `backtrace` (abbreviato `bt`) stampa la catena dei frame attivi sullo Stack (es. `frame #0` nella funzione corrente, `frame #1` nel `main`)."
  },
  {
    "id": "M3-05",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "3.2 Il decadimento degli array (Array Decay)",
    "difficolta": "Intermedia",
    "domanda": "Su un sistema a 64 bit (`sizeof(int) == 4`), cosa stampa il seguente programma?",
    "codice": "#include <stdio.h>\nvoid stampa_dim(int arr[], int dim) {\n    printf(\"%lu \", sizeof(arr));\n}\nint main(void) {\n    int voti[5] = {18, 22, 25, 28, 30};\n    printf(\"%lu \", sizeof(voti));\n    stampa_dim(voti, 5);\n    return 0;\n}",
    "opzioni": [
      "`20 20`",
      "`20 8`",
      "`8 8`",
      "`5 8`"
    ],
    "corretta": 1,
    "spiegazione": "Nel `main`, `voti` è un array statico di 5 `int`, quindi `sizeof(voti)` vale `5 * 4 = 20` byte. Passato a `stampa_dim`, l'array subisce l'array decay diventando un puntatore `int *arr`, per cui `sizeof(arr)` restituisce 8 byte."
  },
  {
    "id": "M3-06",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "3.3 Aritmetica dei puntatori e zucchero sintattico",
    "difficolta": "Avanzata",
    "domanda": "Assumendo `sizeof(double) == 8` e che un array `double d[4]` inizi all'indirizzo decimale `1000`, avendo `double *q = d;`, a quale indirizzo punta `q + 2` e a quale elemento corrisponde `*(q + 2)`?",
    "codice": "",
    "opzioni": [
      "Indirizzo `1002`; elemento `d[0]` incrementato di 2",
      "Indirizzo `1008`; elemento `d[1]`",
      "Indirizzo `1016`; elemento `d[2]`",
      "Indirizzo `1032`; elemento `d[4]`"
    ],
    "corretta": 2,
    "spiegazione": "L'aritmetica dei puntatori scala l'incremento per `sizeof(tipo)`. Per `double *q`, `q + 2` equivale a `1000 + 2 * 8 = 1016`, e `*(q + 2)` corrisponde per zucchero sintattico a `d[2]`."
  },
  {
    "id": "M3-07",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "3.4 Sicurezza: Il modificatore const",
    "difficolta": "Avanzata",
    "domanda": "Considerando `int x = 10;`, quale delle seguenti affermazioni distingue correttamente `const int *p1`, `int * const p2 = &x` e `const int * const p3 = &x`?",
    "codice": "",
    "opzioni": [
      "`p1` può cambiare indirizzo ma non può modificare il dato puntato; `p2` non può cambiare indirizzo ma può modificare il dato puntato; `p3` non permette nessuna delle due modifiche",
      "`p1` non può cambiare indirizzo; `p2` rende il dato puntato in sola lettura; `p3` permette di modificare solo il puntatore",
      "Tutte e tre le dichiarazioni equivalgono al comportamento nativo del nome di un array statico",
      "Solo `p2` genera un errore di compilazione se dereferenziato in lettura"
    ],
    "corretta": 0,
    "spiegazione": "`const` prima di `*` rende costante il dato puntato (`const int *p1`); `const` dopo `*` rende costante il puntatore stesso (`int * const p2`, comportamento analogo al nome di un array); `const int * const p3` rende costanti entrambi."
  },
  {
    "id": "M3-08",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "3.4 Funzioni inline",
    "difficolta": "Intermedia",
    "domanda": "Perché nella lezione si raccomanda di scrivere `static inline` invece del solo `inline` quando si definiscono piccole funzioni in C99?",
    "codice": "",
    "opzioni": [
      "Perché `static` obbliga il compilatore a ignorare i flag di ottimizzazione `-O0` e `-O2`",
      "Perché senza `static` i parametri vengono passati per riferimento anziché per valore",
      "Perché `inline` da solo non riduce l'overhead dello stack frame",
      "Perché in C99 `inline` da solo non garantisce che il codice della funzione venga generato, e il linker può fallire con `undefined reference`"
    ],
    "corretta": 3,
    "spiegazione": "Oltre a essere solo un suggerimento per il compilatore, in C99 l'uso di `inline` senza `static` non garantisce l'emissione del simbolo della funzione, rischiando errori di `undefined reference` in fase di linking."
  },
  {
    "id": "M3-09",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "Esercizio 10: Swap di Puntatori",
    "difficolta": "Avanzata",
    "domanda": "Qual è l'output stampato dal seguente programma che fa uso di un doppio puntatore?",
    "codice": "#include <stdio.h>\nvoid swap_puntatori(int **p1, int **p2) {\n    if (p1 != NULL && p2 != NULL) {\n        int *temp = *p1;\n        *p1 = *p2;\n        *p2 = temp;\n    }\n}\nint main(void) {\n    int x = 100, y = 200;\n    int *ptr1 = &x, *ptr2 = &y;\n    swap_puntatori(&ptr1, &ptr2);\n    printf(\"%d %d %d %d\\n\", x, y, *ptr1, *ptr2);\n    return 0;\n}",
    "opzioni": [
      "`200 100 100 200`",
      "`100 200 200 100`",
      "`200 100 200 100`",
      "`100 200 100 200`"
    ],
    "corretta": 1,
    "spiegazione": "`swap_puntatori` scambia gli indirizzi contenuti in `ptr1` e `ptr2`, non i valori di `x` e `y`. Pertanto `x` e `y` restano `100` e `200`, mentre `*ptr1` ora punta a `y` (`200`) e `*ptr2` punta a `x` (`100`)."
  },
  {
    "id": "M3-10",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 8",
    "sezione": "Esercizio 8: Lunghezza stringa con Aritmetica dei Puntatori",
    "difficolta": "Intermedia",
    "domanda": "Nella seguente funzione per il calcolo della lunghezza di una stringa, cosa restituisce l'espressione `p - s`?",
    "codice": "int calcola_lunghezza_stringa(const char *s) {\n    if (s == NULL) return 0;\n    const char *p = s;\n    while (*p != '\\0') {\n        p++;\n    }\n    return p - s;\n}",
    "opzioni": [
      "La differenza esadecimale grezza tra gli indirizzi inclusivo del terminatore `\\0`",
      "La capacità massima dell'array allocato nello Stack",
      "Il numero di caratteri (`char`) tra l'inizio della stringa e il carattere terminatore `\\0`",
      "Un errore di compilazione perché due puntatori `const` non possono essere sottratti"
    ],
    "corretta": 2,
    "spiegazione": "`p` parte da `s` e avanza di `sizeof(char)` fino al terminatore `\\0`. La differenza tra due puntatori dello stesso array (`p - s`) restituisce il numero di elementi (`char`) compresi tra i due indirizzi."
  },
  {
    "id": "M3-11",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "1.2 Inizializzazione e l’Importanza del Terminatore \\0",
    "difficolta": "Base",
    "domanda": "Cosa succede eseguendo il codice `char s_bug[] = {'B', 'u', 'g'}; printf(\"%s\\n\", s_bug);`?",
    "codice": "",
    "opzioni": [
      "`printf` continua a leggere e stampare celle adiacenti dello Stack oltre `'g'` finché non incontra casualmente un byte nullo `0` oppure provoca un crash (Segmentation Fault)",
      "Il compilatore inserisce automaticamente `\\0` in quarta posizione trattandosi di un array di `char`",
      "Viene stampato esattamente `Bug` perché `printf` deduce la lunghezza dell'array",
      "Il codice non compila per mancanza del carattere di fine stringa"
    ],
    "corretta": 0,
    "spiegazione": "Inizializzando l'array con le graffe senza `'\\0'`, manca la sentinella di fine stringa. `printf(\"%s\", ...)` scorre la RAM adiacente (dangling memory) stampando caratteri spazzatura fino a un byte zero fortuito o a un crash."
  },
  {
    "id": "M3-12",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "1.4 Scansione di Stringhe ed Aritmetica dei Puntatori",
    "difficolta": "Intermedia",
    "domanda": "Avendo dichiarato `char str[] = \"Etna\";`, cosa stampa a schermo l'istruzione `printf(\"%s\\n\", str + 2);`?",
    "codice": "",
    "opzioni": [
      "`Et`",
      "`Etna2`",
      "`tna`",
      "`na`"
    ],
    "corretta": 3,
    "spiegazione": "`str` decade a puntatore al carattere `'E'` (indice 0). L'espressione `str + 2` punta due byte più avanti, cioè al carattere `'n'` (indice 2), quindi `printf(\"%s\", ...)` stampa `\"na\"` fino al `'\\0'`."
  },
  {
    "id": "M3-13",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "2.2 Conversione Sicura di Stringhe (strtod vs atoi)",
    "difficolta": "Intermedia",
    "domanda": "Quale output produce il seguente frammento di codice che utilizza `strtod`?",
    "codice": "char input[] = \"137.56 euro\";\nchar *endptr;\ndouble prezzo = strtod(input, &endptr);\nif (input != endptr) {\n    printf(\"%.2f|%s\", prezzo, endptr);\n}",
    "opzioni": [
      "`0.00|137.56 euro`",
      "`137.56| euro`",
      "`137.56|euro`",
      "Non stampa nulla perché `input == endptr`"
    ],
    "corretta": 1,
    "spiegazione": "`strtod` converte il prefisso numerico `137.56` e imposta `endptr` all'indirizzo del primo carattere non convertibile (lo spazio prima di `euro`), quindi `endptr` punta a `\" euro\"`."
  },
  {
    "id": "M3-14",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "2.2 Conversione Sicura di Stringhe (strtod vs atoi)",
    "difficolta": "Base",
    "domanda": "Qual è il principale problema di sicurezza e affidabilità della funzione `atoi` rispetto a `strtol`?",
    "codice": "",
    "opzioni": [
      "`atoi` sovrascrive la stringa sorgente con il carattere `\\0`",
      "`atoi` accetta solo stringhe allocate dinamicamente nello Heap",
      "`atoi` restituisce `0` sia per la stringa valida `\"0\"` sia in caso di fallimento (es. `\"ciao\"`), impedendo di distinguere i due casi",
      "`atoi` provoca automaticamente un Buffer Overflow se la stringa contiene spazi"
    ],
    "corretta": 2,
    "spiegazione": "Se `atoi` restituisce `0`, non è possibile stabilire se l'utente abbia digitato il valore numerico `\"0\"` oppure una stringa non numerica invalida; `strtol` risolve il problema tramite `endptr`."
  },
  {
    "id": "M3-15",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "3.1 La piaga del Buffer Overflow e la soluzione fgets",
    "difficolta": "Intermedia",
    "domanda": "Nel codice sicuro con `fgets(nome, sizeof(nome), stdin)`, a cosa serve l'istruzione `nome[strcspn(nome, \"\\n\")] = '\\0';`?",
    "codice": "",
    "opzioni": [
      "A rimuovere l'eventuale carattere di invio `\\n` acquisito da `fgets`, sostituendolo con il terminatore di stringa `\\0`",
      "Ad aggiungere manualmente il terminatore `\\0` perché `fgets` non lo inserisce mai",
      "A svuotare i caratteri residui rimasti nel buffer `stdin` dopo una `scanf` precedente",
      "A troncare la stringa al primo spazio inserito dall'utente"
    ],
    "corretta": 0,
    "spiegazione": "`fgets` legge fino a `sizeof(nome) - 1` caratteri includendo anche l'invio `'\\n'` nel buffer se presente; `nome[strcspn(nome, \"\\n\")] = '\\0'` individua la posizione del newline e lo sostituisce con `\\0`."
  },
  {
    "id": "M3-16",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "3.2 Le Matrici (Linearizzazione in Row-Major Order)",
    "difficolta": "Avanzata",
    "domanda": "In un'architettura in cui `sizeof(int) == 4`, una matrice `int M[3][4]` è allocata all'indirizzo base `1000` in Row-Major Order. Qual è l'indirizzo fisico di `M[2][1]` e perché nella firma `void stampa_matrice(int M[][4], int righe)` va specificato `4`?",
    "codice": "",
    "opzioni": [
      "Indirizzo `1024`; il `4` serve per allocare le righe nello Stack Frame della funzione",
      "Indirizzo `1032`; il `4` permette di passare la matrice per valore anziché per indirizzo",
      "Indirizzo `1012`; la CPU calcola `1000 + (2 + 1) * 4`",
      "Indirizzo `1036`; la CPU deve conoscere il numero di colonne per calcolare l'offset `Indirizzo Base + (i * Numero Colonne + j) * sizeof(tipo)`"
    ],
    "corretta": 3,
    "spiegazione": "In Row-Major Order l'indirizzo di `M[2][1]` è `1000 + (2 * 4 + 1) * 4 = 1000 + 36 = 1036`. La CPU non necessita del numero di righe per calcolare l'offset, ma deve conoscere il numero di colonne per sapere quanti elementi scavalcare a ogni salto di riga."
  },
  {
    "id": "M3-17",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "3.3 Matrici di Caratteri come Array di Stringhe",
    "difficolta": "Intermedia",
    "domanda": "Data la matrice di caratteri `char arr[3][10] = {\"Etna\", \"Corso\", \"Catania\"};`, cosa succede eseguendo `arr[0] = \"GFG\";` e come si modifica invece correttamente la prima stringa?",
    "codice": "",
    "opzioni": [
      "Compila regolarmente e cambia solo i primi 3 caratteri; alternativa consigliata: `strcat(arr[0], \"GFG\")`",
      "Errore di compilazione perché `arr[0]` rappresenta un array/puntatore costante non riassegnabile; per modificarla occorre la copia dei caratteri con `strcpy(arr[0], \"GFG\")`",
      "Segmentation Fault a run-time perché `\"GFG\"` è in RoData; occorre prima chiamare `strcmp`",
      "Compila ed esegue senza errori grazie alla conversione implicita tra array e stringhe letterali"
    ],
    "corretta": 1,
    "spiegazione": "`arr[0]` è l'indirizzo base fisso della prima riga della matrice (un puntatore costante non riassegnabile), quindi `arr[0] = \"GFG\";` genera l'errore `assignment to expression with array type`. Per alterarne il testo si usa `strcpy(arr[0], \"GFG\")`."
  },
  {
    "id": "M3-18",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 9",
    "sezione": "2.3 Uso della Libreria <string.h>",
    "difficolta": "Base",
    "domanda": "Quale risultato restituisce la chiamata `strcmp(\"albero\", \"barca\")` e per quale motivo?",
    "codice": "",
    "opzioni": [
      "`0`, perché entrambe le parole sono stringhe valide terminate da `\\0`",
      "Un valore strettamente positivo, perché `'b'` ha un codice ASCII inferiore ad `'a'`",
      "Un valore strettamente negativo, perché nel confronto lessicografico carattere per carattere `'a'` precede `'b'`",
      "`1`, perché `\"albero\"` ha lunghezza maggiore di `\"barca\"`"
    ],
    "corretta": 2,
    "spiegazione": "`strcmp(s1, s2)` effettua un confronto lessicografico sottraendo i caratteri corrispondenti: poiché `'a' < 'b'`, la funzione restituisce un valore negativo ad indicare che `\"albero\"` precede `\"barca\"`."
  },
  {
    "id": "M3-19",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "2.1 Perché lo Shuffling “Ingenuo” è Sbagliato",
    "difficolta": "Avanzata",
    "domanda": "Perché lo shuffling ingenuo (scorrere `i` da `0` a `n-1` e scambiare `arr[i]` con `arr[rand() % n]`) genera permutazioni statisticamente distorte (con bias) su un array di `N` elementi?",
    "codice": "",
    "opzioni": [
      "Perché produce `N^N` possibili percorsi di esecuzione e, non essendo `N^N` quasi mai divisibile per le `N!` permutazioni possibili, alcune permutazioni risultano più probabili di altre",
      "Perché impedisce a qualunque elemento di rimanere nella propria posizione iniziale",
      "Perché la funzione `swap` provoca un crash quando `i` e `j` coincidono",
      "Perché ha complessità quadratica `O(N^2)` invece che lineare `O(N)`"
    ],
    "corretta": 0,
    "spiegazione": "Con `N` scelte ciascuna tra `N` possibili posizioni si ottengono `N^N` percorsi equiprobabili. Poiché `N^N` non è divisibile per `N!` (per `N >= 3`), è matematicamente impossibile distribuire i percorsi in modo equo sulle `N!` permutazioni."
  },
  {
    "id": "M3-20",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "2.2 L’Algoritmo di Fisher-Yates",
    "difficolta": "Intermedia",
    "domanda": "Nell'algoritmo di Fisher-Yates (`for (int i = n - 1; i > 0; i--)`), come viene scelto l'indice casuale `j` a ogni iterazione e qual è la complessità dell'algoritmo?",
    "codice": "",
    "opzioni": [
      "`j` tra `0` e `n - 1` con `rand() % n`; complessità `O(N^2)`",
      "`j` tra `i` e `n - 1`; complessità `O(N log N)`",
      "`j` tra `0` e `i - 1`; complessità `O(N)` con array ausiliario",
      "`j` tra `0` e `i` incluso (`rand() % (i + 1)`); complessità `O(N)` e in-place"
    ],
    "corretta": 3,
    "spiegazione": "La versione di Durstenfeld restringe progressivamente lo spazio di scelta a `i + 1` elementi (`0 <= j <= i`), generando esattamente `N!` percorsi equiprobabili (probabilità `1/N!`) in tempo lineare `O(N)` e senza memoria aggiuntiva."
  },
  {
    "id": "M3-21",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "Esercizio 3: Conta Confronti e Scambi nel Selection Sort",
    "difficolta": "Intermedia",
    "domanda": "Applicando il Selection Sort con controllo `if (min_idx != i)` all'array `dati[] = {4, 2, 5, 1, 3}` (`n = 5`), quanti confronti e quanti scambi fisici (`swap`) vengono eseguiti complessivamente?",
    "codice": "",
    "opzioni": [
      "20 confronti e 5 scambi",
      "10 confronti e 2 scambi",
      "15 confronti e 3 scambi",
      "10 confronti e 4 scambi"
    ],
    "corretta": 1,
    "spiegazione": "Su 5 elementi i confronti del ciclo interno sono sempre `4 + 3 + 2 + 1 = 10`. Gli scambi avvengono solo quando `min_idx != i`: al passo `i=0` (`4` con `1`, array `{1,2,5,4,3}`) e al passo `i=2` (`5` con `3`, array `{1,2,3,4,5}`), per un totale di 2 scambi (comunque mai più di `n - 1 = 4`)."
  },
  {
    "id": "M3-22",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "3.2 Bubble Sort: “Le Bollicine in RAM”",
    "difficolta": "Base",
    "domanda": "Nel Bubble Sort ottimizzato, cosa implica il fatto che al termine di una passata del ciclo interno il flag `scambiato` sia rimasto `false`?",
    "codice": "",
    "opzioni": [
      "Che l'elemento più piccolo ha raggiunto l'ultima cella dell'array",
      "Che solo metà dell'array risulta ordinata e occorre invertire il verso di scansione",
      "Che nessuna coppia adiacente era fuori ordine (`arr[j] > arr[j + 1]` è sempre falsa), quindi l'array è già ordinato e si può uscire con `break`",
      "Che l'array contiene elementi duplicati che bloccano gli scambi"
    ],
    "corretta": 2,
    "spiegazione": "Se durante un'intera passata non avviene alcuno scambio, ogni elemento è già minore o uguale al suo successivo: la condizione `if (!scambiato) break;` interrompe anticipatamente l'algoritmo."
  },
  {
    "id": "M3-23",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "3.3 Insertion Sort: “L’Ordinamento delle Carte”",
    "difficolta": "Intermedia",
    "domanda": "Qual è il vantaggio fisico dell'Insertion Sort rispetto a Bubble Sort e Selection Sort per quanto riguarda la manipolazione della memoria RAM?",
    "codice": "",
    "opzioni": [
      "Estrarre il valore corrente in `temp` e far slittare a destra gli elementi maggiori (`arr[j + 1] = arr[j]`) evita continui swap bidirezionali, riducendo gli accessi in scrittura in RAM",
      "Non utilizza alcun ciclo annidato, risultando sempre di complessità `O(N)` su qualunque input",
      "Alloca un secondo array ausiliario per evitare confronti tra elementi adiacenti",
      "Opera esclusivamente su puntatori a stringhe senza spostare i dati"
    ],
    "corretta": 0,
    "spiegazione": "A differenza di Bubble e Selection Sort che scambiano elementi con tre scritture per swap, l'Insertion Sort lavora tramite slittamenti progressivi unidirezionali (shifting) verso destra e un solo inserimento finale di `temp`."
  },
  {
    "id": "M3-24",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "4.2 Prevenire l’Overflow nel Calcolo del Punto Medio",
    "difficolta": "Avanzata",
    "domanda": "Nella Ricerca Dicotomica, perché è buona norma calcolare l'indice centrale con `int mid = low + (high - low) / 2;` anziché `int mid = (low + high) / 2;`?",
    "codice": "",
    "opzioni": [
      "Perché `(low + high) / 2` restituisce un risultato in virgola mobile troncato in modo errato",
      "Perché `(low + high) / 2` richiede un confronto aggiuntivo nel ciclo `while`",
      "Perché `(low + high) / 2` esclude sempre l'indice `0` dal calcolo",
      "Perché per valori di `low` e `high` molto grandi (vicini a `2^31 - 1`), `low + high` può andare in integer overflow diventando negativo e causando un crash di accesso all'array"
    ],
    "corretta": 3,
    "spiegazione": "La somma `low + high` può superare il massimo rappresentabile in un `int` (`2^31 - 1`), producendo un risultato negativo per overflow. La sottrazione `high - low` non eccede mai la dimensione dell'intervallo, prevenendo il bug."
  },
  {
    "id": "M3-25",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "4.3 Analisi quantitativa dell’efficienza",
    "difficolta": "Base",
    "domanda": "Dovendo cercare una chiave nel caso peggiore in un array ordinato di esattamente `N = 1.048.576` elementi (`2^20`), quanti confronti eseguono al massimo la Ricerca Lineare e la Ricerca Dicotomica?",
    "codice": "",
    "opzioni": [
      "`524.288` confronti per la Ricerca Lineare; `10` per la Ricerca Dicotomica",
      "`1.048.576` confronti per la Ricerca Lineare; `20` per la Ricerca Dicotomica",
      "`20` confronti per la Ricerca Lineare; `1` per la Ricerca Dicotomica",
      "`1.048.576` confronti per la Ricerca Lineare; `1.024` per la Ricerca Dicotomica"
    ],
    "corretta": 1,
    "spiegazione": "La Ricerca Lineare nel caso peggiore ispeziona tutti gli `N = 1.048.576` elementi. La Ricerca Dicotomica dimezza l'area a ogni passo e, poiché `2^20 = 1.048.576`, termina in al massimo `20` confronti."
  },
  {
    "id": "M3-26",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "Esercizio 10: Ricerca Dicotomica con Verifica Indici Limite",
    "difficolta": "Avanzata",
    "domanda": "Quale comportamento implementa la seguente variante della ricerca dicotomica?",
    "codice": "int cerca(int arr[], int n, int chiave) {\n    int low = 0, high = n - 1, ris = -1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == chiave) {\n            ris = mid;\n            high = mid - 1;\n        } else if (arr[mid] < chiave) {\n            low = mid + 1;\n        } else {\n            high = mid - 1;\n        }\n    }\n    return ris;\n}",
    "opzioni": [
      "Restituisce l'indice dell'ultima occorrenza (più a destra) della chiave",
      "Entra in un loop infinito se la chiave appare almeno due volte nell'array",
      "Restituisce l'indice della prima occorrenza (quella più a sinistra) della chiave in presenza di duplicati",
      "Restituisce il numero complessivo di occorrenze della chiave"
    ],
    "corretta": 2,
    "spiegazione": "Trovando `arr[mid] == chiave`, la funzione non termina subito ma salva `mid` in `ris` e restringe la ricerca a sinistra (`high = mid - 1`) finché `low <= high`, garantendo così l'indice della prima occorrenza."
  },
  {
    "id": "M3-27",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 10",
    "sezione": "Esercizio 9: Rimozione dei Duplicati in un Array Ordinato",
    "difficolta": "Intermedia",
    "domanda": "Nella funzione `rimuovi_duplicati(int arr[], int n)` su un array ordinato, perché dopo il ciclo `for (int i = 0; i < n - 1; i++)` viene eseguita l'istruzione `arr[j] = arr[n - 1]; j++;`?",
    "codice": "",
    "opzioni": [
      "Perché l'algoritmo opera in-place e il ciclo confronta ogni elemento con il successivo fermandosi a `n - 2`, quindi l'ultimo elemento `arr[n - 1]` non è ancora stato salvato nella porzione unica",
      "Perché occorre aggiungere un valore sentinella al termine dell'array",
      "Perché l'ultimo elemento va sempre duplicato per mantenere la dimensione pari",
      "Perché `arr[n - 1]` contiene temporaneamente il minimo estratto dall'array ausiliario"
    ],
    "corretta": 0,
    "spiegazione": "L'algoritmo opera in-situ senza vettori ausiliari confrontando `arr[i]` con `arr[i + 1]` per `i` da `0` a `n - 2`. L'ultimo elemento `arr[n - 1]` non ha un successore e va quindi copiato esplicitamente in `arr[j]` prima di incrementare `j`."
  },
  {
    "id": "M3-28",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "1.2 L’Anatomia di argc e argv nello Stack",
    "difficolta": "Base",
    "domanda": "Lanciando un programma C da riga di comando con `./elabora dati.csv 10`, quali sono i valori di `argc`, `argv[0]`, `argv[2]` e `argv[argc]`?",
    "codice": "",
    "opzioni": [
      "`argc = 2`, `argv[0] = \"dati.csv\"`, `argv[2] = NULL`, `argv[argc] = \"10\"`",
      "`argc = 3`, `argv[0] = \"./elabora\"`, `argv[2] = \"10\"`, `argv[argc] = NULL`",
      "`argc = 3`, `argv[0] = \"elabora\"`, `argv[2] = 10` (intero), `argv[argc] = \"\\0\"`",
      "`argc = 4`, `argv[0] = \"./elabora\"`, `argv[2] = \"10\"`, `argv[argc] = \"\"`"
    ],
    "corretta": 1,
    "spiegazione": "`argc` conta tutti gli argomenti incluso il nome dell'eseguibile (`3`). `argv[0]` è `\"./elabora\"`, `argv[1]` è `\"dati.csv\"`, `argv[2]` è la stringa `\"10\"`, mentre `argv[argc]` è per standard sempre il puntatore nullo `NULL`."
  },
  {
    "id": "M3-29",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "La mutabilità di argv",
    "difficolta": "Avanzata",
    "domanda": "Supponendo `argc > 1`, cosa succede se all'interno del `main` eseguiamo l'istruzione `argv[1][0] = 'X';`?",
    "codice": "",
    "opzioni": [
      "Errore di compilazione, perché `argv` è di sola lettura per specifica ANSI C",
      "Segmentation Fault a run-time, perché le stringhe passate da CLI vengono caricate nel segmento `RoData`",
      "La modifica viene applicata a una copia temporanea e non è visibile rileggendo `argv[1]`",
      "L'operazione riesce senza errori, perché il loader del Sistema Operativo deposita i testi degli argomenti all'inizio dello Stack (prima dello Stack Frame del `main`), rendendoli mutabili"
    ],
    "corretta": 3,
    "spiegazione": "Le stringhe degli argomenti CLI non si trovano in `RoData`: vengono collocate dal loader del Sistema Operativo all'inizio assoluto della memoria Stack, e sono quindi modificabili in-place (es. anche con `strtok(argv[1], ...)`)."
  },
  {
    "id": "M3-30",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "Reindirizzamento dei Flussi da Terminale",
    "difficolta": "Intermedia",
    "domanda": "Eseguendo da terminale `./programma > output.txt 2> errori.log`, dove vengono indirizzati rispettivamente un messaggio stampato con `printf(...)` e un messaggio stampato con `fprintf(stderr, ...)`?",
    "codice": "",
    "opzioni": [
      "Entrambi finiscono in `output.txt`, lasciando `errori.log` vuoto",
      "`printf` resta sullo schermo del terminale e `fprintf(stderr, ...)` va in `errori.log`",
      "`printf` (su `stdout`, File Descriptor 1) viene salvato in `output.txt`, mentre `fprintf(stderr, ...)` (File Descriptor 2) viene salvato in `errori.log`",
      "Entrambi vengono uniti in `errori.log` in ordine cronologico"
    ],
    "corretta": 2,
    "spiegazione": "L'operatore `>` redireziona il File Descriptor 1 (`stdout`), mentre `2>` redireziona il File Descriptor 2 (`stderr`), permettendo di separare i dati regolari dai messaggi diagnostici in due file distinti."
  },
  {
    "id": "M3-31",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "2.3 EOF, getchar e la lettura carattere per carattere",
    "difficolta": "Intermedia",
    "domanda": "Perché il tipo di ritorno della funzione standard `getchar()` (e `fgetc()`) è `int` e non `char`?",
    "codice": "",
    "opzioni": [
      "Perché deve poter rappresentare tutti i 256 possibili valori di un byte (`0..255`) più il valore speciale `EOF` (tipicamente `-1`) senza confonderlo con alcun carattere valido",
      "Perché `getchar()` legge automaticamente numeri interi completi da `stdin`",
      "Perché il tipo `char` in C non supporta il confronto tramite `!=`",
      "Perché lo Stack Frame non consente di restituire tipi da 1 byte"
    ],
    "corretta": 0,
    "spiegazione": "Un singolo byte ha 256 configurazioni possibili (`0..255`). Restituendo `int`, `getchar()` può distinguere nettamente il valore speciale `EOF` (`-1`) da qualunque carattere valido letto dallo stream."
  },
  {
    "id": "M3-32",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "3.3 Robust Line-by-Line Parsing",
    "difficolta": "Avanzata",
    "domanda": "Perché nella lettura di file strutturati (es. CSV) l'approccio \"Robust Line-by-Line Parsing\" preferisce `fgets()` + tokenizzazione in RAM rispetto a `fscanf(fp, \"%s %d\", ...)`?",
    "codice": "",
    "opzioni": [
      "Perché `fscanf` può aprire solo file in modalità `\"w\"` e non `\"r\"`",
      "Perché se una riga contiene un dato malformato, `fscanf` fallisce lasciando i caratteri incongruenti nel buffer dello stream (rischiando loop infiniti o salti), mentre con `fgets()` l'errore di decodifica resta isolato in RAM alla singola riga",
      "Perché `fgets()` converte automaticamente le stringhe in interi e chiude il file con `fclose`",
      "Perché `fscanf` non riesce a leggere più di una riga per file"
    ],
    "corretta": 1,
    "spiegazione": "Dividere l'acquisizione della riga grezza (`fgets`) dalla sua decodifica in RAM (`strtok` / `strtol`) impedisce che una riga corrotta blocchi il file stream: il programma può segnalare l'anomalia su `stderr` e proseguire con la riga successiva."
  },
  {
    "id": "M3-33",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "La Trappola del Terminatore",
    "difficolta": "Avanzata",
    "domanda": "Cosa stampa esattamente a video l'istruzione `printf` al termine del seguente programma?",
    "codice": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char str[] = \"Ciao,sono,io\";\n    char *a = strtok(str, \",\");\n    while (a != NULL) {\n        a = strtok(NULL, \",\");\n    }\n    printf(\"Stringa finale: %s\\n\", str);\n    return 0;\n}",
    "opzioni": [
      "`Stringa finale: Ciao,sono,io`",
      "`Stringa finale: io`",
      "`Stringa finale: (null)`",
      "`Stringa finale: Ciao`"
    ],
    "corretta": 3,
    "spiegazione": "`strtok` è distruttiva e opera in-place sostituendo ogni delimitatore trovato con `\\0`. La prima virgola viene sovrascritta con `\\0`, quindi `printf(\"%s\", str)` si ferma subito dopo `\"Ciao\"` ignorando i token successivi ancora in RAM."
  },
  {
    "id": "M3-34",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Lezione 11",
    "sezione": "3.4 Tokenizzazione con strtok (In-Place Tokenizer)",
    "difficolta": "Intermedia",
    "domanda": "Cosa accade passando una stringa letterale dichiarata come `char *s = \"Etna,Corso,Catania\";` come primo argomento di `strtok(s, \",\")`?",
    "codice": "",
    "opzioni": [
      "Segmentation Fault a run-time, poiché le stringhe letterali risiedono in memoria protetta a sola lettura (`RoData`) e `strtok` tenta di scrivere `\\0` al posto del delimitatore",
      "Funziona regolarmente perché `strtok` copia automaticamente la stringa nello Stack",
      "Restituisce `NULL` senza modificare la stringa",
      "Errore di compilazione per incompatibilità di tipo tra `char *` e `char []`"
    ],
    "corretta": 0,
    "spiegazione": "Una stringa letterale puntata da `char *s` risiede nel segmento `RoData` (Read-Only Data). Poiché `strtok` modifica fisicamente la stringa in-place, il tentativo di scrittura provoca una violazione di accesso in memoria."
  },
  {
    "id": "M3-35",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 4",
    "sezione": "1. lab4-demo (Live Coding in Aula)",
    "difficolta": "Intermedia",
    "domanda": "Nell'esercitazione `duplicates_compress.c` del Laboratorio 4, quali operazioni vengono combinate per manipolare il vettore?",
    "codice": "",
    "opzioni": [
      "Parsing di righe CSV tramite `fgets` e `strtok` con segnalazione su `stderr`",
      "Ordinamento tramite Bubble Sort bidirezionale e ricerca binaria ricorsiva",
      "Identificazione degli indici di minimo e massimo, conteggio delle occorrenze in sotto-segmenti limitati e compattazione in-place eliminando i duplicati consecutivi tramite puntatori",
      "Generazione di una permutazione pseudo-casuale a 256 byte con algoritmo di Fisher-Yates"
    ],
    "corretta": 2,
    "spiegazione": "La demo del Laboratorio 4 (`duplicates_compress.c`) applica il passaggio per indirizzo tramite puntatori per trovare indici di minimo/massimo, contare occorrenze in sotto-segmenti e compattare in-place l'array rimuovendo duplicati consecutivi."
  },
  {
    "id": "M3-36",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 4",
    "sezione": "2. lab4-assignment (Esercitazione Autonoma)",
    "difficolta": "Avanzata",
    "domanda": "Nell'esercizio `stable_segments.c` del Laboratorio 4, qual è l'obiettivo dell'elaborazione sull'array in ingresso?",
    "codice": "",
    "opzioni": [
      "Ordinare l'intero array in senso decrescente mantenendo inalterato il primo sotto-array già ordinato",
      "Individuare il sotto-segmento continuo più lungo le cui oscillazioni fra massimo e minimo siano inferiori a una soglia `k`, applicando poi un clamping correttivo agli elementi esterni al segmento",
      "Dividere l'array in `k` partizioni di uguale lunghezza e scambiare gli estremi tramite `swap`",
      "Rimuovere tutti gli elementi che superano la media aritmetica dell'array usando un vettore ausiliario"
    ],
    "corretta": 1,
    "spiegazione": "L'assignment `stable_segments.c` richiede la ricerca del più lungo sotto-segmento continuo stabile (differenza tra massimo e minimo inferiore alla soglia `k`) e l'applicazione di un clamping correttivo sugli elementi esterni a tale segmento."
  },
  {
    "id": "M3-37",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 5",
    "sezione": "1. lab5-demo (Live Coding in Aula)",
    "difficolta": "Intermedia",
    "domanda": "Nell'esercizio `byte_cipher.c` del Laboratorio 5, come viene generata in modo deterministico la tabella di cifratura a partire dalla password mnemonica?",
    "codice": "",
    "opzioni": [
      "Applicando un offset ASCII fisso calcolato con `atoi` su ogni carattere",
      "Ordinando alfabeticamente i caratteri della password in una matrice 2D tramite Insertion Sort",
      "Leggendo una mappa di sostituzione da un file binario mediante `fseek` e `ftell`",
      "Derivando un seed numerico dalla password testuale per generare una permutazione pseudo-casuale di 256 byte tramite l'algoritmo di Fisher-Yates"
    ],
    "corretta": 3,
    "spiegazione": "Nel cifrario simmetrico byte-a-byte del Laboratorio 5, la password viene convertita in un seed numerico deterministico per mescolare un array di 256 byte con Fisher-Yates, usato poi per codificare e decodificare il testo."
  },
  {
    "id": "M3-38",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 5",
    "sezione": "2. lab5-assignment (Esercitazione Autonoma)",
    "difficolta": "Intermedia",
    "domanda": "Nell'esercizio `password_set.c` del Laboratorio 5, in quale struttura dati vengono salvate le `N` password di lunghezza `L` e quali vincoli globali devono soddisfare?",
    "codice": "",
    "opzioni": [
      "In una matrice 2D di caratteri (`char`), garantendo l'assenza di duplicati e una distanza di Hamming minima tra coppie di password",
      "In un array di puntatori a `FILE`, garantendo l'ordinamento lessicografico con `strcmp`",
      "In una sequenza di record binari a lunghezza fissa, verificando la somma dei crediti",
      "In un buffer monodimensionale separato da virgole, verificando i vincoli con `strtok`"
    ],
    "corretta": 0,
    "spiegazione": "`password_set.c` usa una matrice bidimensionale di `char` per memorizzare `N` password lunghe `L`, imponendo vincoli locali (caratteri speciali, nessuna sequenza semplice) e globali (nessun duplicato e distanza di Hamming minima tra coppie)."
  },
  {
    "id": "M3-39",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 6",
    "sezione": "1. lab6-demo (Live Coding in Aula)",
    "difficolta": "Intermedia",
    "domanda": "Nell'esercizio `studyplan.c` del Laboratorio 6, come viene gestita la navigazione casuale sui record binari a dimensione fissa e come si seleziona l'azione da eseguire (`new`, `append`, `print`, `sort`, `stats`)?",
    "codice": "",
    "opzioni": [
      "Con `fgets` e `strtok` su file CSV; azione selezionata tramite menu interattivo con `scanf`",
      "Con `fseek` e `ftell` per l'accesso casuale e l'ordinamento in-place su file binario; azione selezionata tramite argomenti da riga di comando (`argc` e `argv`)",
      "Con `getchar` e `fputc` carattere per carattere; azione selezionata tramite reindirizzamento di `stderr`",
      "Con una matrice `char[N][L]` in RAM; azione selezionata tramite `strtod`"
    ],
    "corretta": 1,
    "spiegazione": "La demo `studyplan.c` gestisce record binari a formato fisso (materia, crediti, voto, lode) utilizzando `fseek` e `ftell` per accesso casuale e ordinamento in-place su file, selezionando la modalità operativa via argomenti CLI."
  },
  {
    "id": "M3-40",
    "modulo": "Modulo 3: Puntatori, Stringhe, Algoritmi e CLI",
    "lezione": "Laboratorio 6",
    "sezione": "2. lab6-assignment (Esercitazione Autonoma)",
    "difficolta": "Base",
    "domanda": "Nell'esercizio `logcli.c` del Laboratorio 6, qual è il formato delle righe del file di log in input e qual è il risultato prodotto dal programma?",
    "codice": "",
    "opzioni": [
      "Record binari contenenti nome materia, crediti, voto e lode, salvati poi ordinati nello stesso file",
      "Coppie `chiave=valore` con commenti `#`, stampate su `stderr` in ordine inverso",
      "Righe testuali nel formato `LEVEL;TIMESTAMP;MESSAGE`, eseguendo validazioni riga per riga, conteggio di parole chiave e produzione di un report riassuntivo su un secondo file di output",
      "Indirizzi IPv4 nel formato `A.B.C.D`, convertiti in esadecimale su `stdout`"
    ],
    "corretta": 2,
    "spiegazione": "`logcli.c` implementa un analizzatore CLI che scansiona e valida riga per riga un file di log testuale strutturato come `LEVEL;TIMESTAMP;MESSAGE`, conta le parole chiave rilevate e scrive un report riassuntivo su un file di output."
  },
  {
    "id": "M4-01",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "1.1 Testo contro Binario: L’Illusione ASCII",
    "difficolta": "Base",
    "domanda": "Salvando il valore intero 1000000 (un milione) su disco prima con fprintf(\"%d\", numero) in un file di testo e poi con fwrite(&numero, sizeof(int), 1, fp_bin) in un file binario (su sistema con int a 32 bit), quanti byte occuperanno rispettivamente i due file?",
    "codice": "int numero = 1000000;\nfprintf(fp_txt, \"%d\", numero);\nfwrite(&numero, sizeof(int), 1, fp_bin);",
    "opzioni": [
      "4 byte il file di testo e 7 byte il file binario",
      "7 byte il file di testo e 4 byte il file binario",
      "7 byte entrambi i file",
      "4 byte il file di testo e 32 byte il file binario"
    ],
    "corretta": 1,
    "spiegazione": "Nella sezione 1.1 si spiega che fprintf converte 1000000 in una stringa di 7 caratteri ASCII (7 byte), mentre un int in RAM occupa rigorosamente 4 byte (32 bit) e fwrite ne esegue il dump binario diretto su disco senza traduzioni."
  },
  {
    "id": "M4-02",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "1.2 La Scrittura Binaria con fwrite",
    "difficolta": "Base",
    "domanda": "Supponendo che sizeof(double) sia 8 byte e che la scrittura vada a buon fine senza errori, quale valore restituisce la seguente chiamata a fwrite?",
    "codice": "double array[10];\nsize_t res = fwrite(array, sizeof(double), 10, fp);",
    "opzioni": [
      "80, ovvero il numero totale di byte trasferiti sul file",
      "0, a indicare l'assenza di errori in scrittura",
      "10, ovvero il numero di elementi scritti con successo",
      "8, ovvero la dimensione in byte di ciascun elemento"
    ],
    "corretta": 2,
    "spiegazione": "Come indicato nei quiz e negli esempi della Lezione 12, sia fwrite che fread restituiscono il numero di blocchi/elementi letti o scritti con successo (il terzo argomento, qui 10), e non il numero totale di byte."
  },
  {
    "id": "M4-03",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "2.2 Navigazione nel File con fseek e ftell",
    "difficolta": "Intermedia",
    "domanda": "Il file binario \"array.bin\" contiene esattamente i 5 interi {10, 20, 30, 40, 50} scritti consecutivamente. Cosa stampa a schermo il seguente frammento di codice?",
    "codice": "FILE *fp = fopen(\"array.bin\", \"rb\");\nif (fp != NULL) {\n    fseek(fp, 2 * sizeof(int), SEEK_SET);\n    int val;\n    fread(&val, sizeof(int), 1, fp);\n    printf(\"%d\\n\", val);\n    fclose(fp);\n}",
    "opzioni": [
      "30",
      "20",
      "40",
      "10"
    ],
    "corretta": 0,
    "spiegazione": "SEEK_SET imposta lo spostamento a partire dall'inizio del file: saltando 2 * sizeof(int) byte si oltrepassano i primi due interi (10 e 20), posizionando il cursore sul terzo elemento (indice 2), ovvero 30."
  },
  {
    "id": "M4-04",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "Esercizio 2: Calcolo della Dimensione di un File (file_size.c)",
    "difficolta": "Intermedia",
    "domanda": "Nel programma file_size.c per determinare la dimensione esatta in byte di un file qualsiasi tramite fseek e ftell, perché è importante aprire il file in modalità \"rb\" anziché \"r\"?",
    "codice": "FILE *fp = fopen(argv[1], \"rb\");\nfseek(fp, 0, SEEK_END);\nlong dimensione = ftell(fp);",
    "opzioni": [
      "Perché in modalità \"r\" la funzione ftell restituisce sempre -1",
      "Perché la costante SEEK_END è supportata solo per file con estensione .bin",
      "Perché in modalità \"r\" la funzione fseek non può accettare offset pari a 0",
      "Per evitare conversioni dei caratteri di newline che altererebbero il conteggio dei byte"
    ],
    "corretta": 3,
    "spiegazione": "Nell'Esercizio 2 della Lezione 12 si specifica espressamente di aprire il file in modalità binaria (\"rb\") per evitare conversioni di newline che alterano i conteggi dei byte quando si usa fseek(fp, 0, SEEK_END) seguito da ftell(fp)."
  },
  {
    "id": "M4-05",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "2.3 Record a Dimensione Fissa",
    "difficolta": "Avanzata",
    "domanda": "In un archivio binario con record a dimensione fissa di 50 byte (RECORD_SIZE = 50), viene scritto un buffer di char usando memset(buffer, '\\0', RECORD_SIZE) e strncpy(buffer, nomi[i], RECORD_SIZE - 1). A quale offset in byte inizia il record di indice i = 3 e perché si usa RECORD_SIZE - 1 in strncpy?",
    "codice": "memset(buffer, '\\0', RECORD_SIZE);\nstrncpy(buffer, nomi[i], RECORD_SIZE - 1);\nfwrite(buffer, RECORD_SIZE, 1, out);",
    "opzioni": [
      "Inizia all'offset 200; RECORD_SIZE - 1 serve a lasciare spazio per il carattere '\\n'",
      "Inizia all'offset 150; RECORD_SIZE - 1 garantisce che l'ultimo byte resti '\\0' come terminatore",
      "Inizia all'offset 100; RECORD_SIZE - 1 evita che fwrite scriva 50 byte",
      "Inizia all'offset 153; RECORD_SIZE - 1 compensa l'header di 3 byte del file"
    ],
    "corretta": 1,
    "spiegazione": "Con record di dimensione fissa pari a 50 byte, l'offset del record i è i * Dimensione Record = 3 * 50 = 150. Azzerando il buffer con memset e copiando al massimo RECORD_SIZE - 1 caratteri con strncpy, si preserva il terminatore nullo '\\0' finale."
  },
  {
    "id": "M4-06",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "3.2 Esempi Algoritmici Classici",
    "difficolta": "Base",
    "domanda": "Cosa viene stampato a schermo invocando stampa_inverso(\"prog\")?",
    "codice": "void stampa_inverso(char *str) {\n    if (*str == '\\0') {\n        return;\n    }\n    stampa_inverso(str + 1);\n    putchar(*str);\n}",
    "opzioni": [
      "prog",
      "p",
      "gorp",
      "g"
    ],
    "corretta": 2,
    "spiegazione": "La chiamata ricorsiva stampa_inverso(str + 1) precede putchar(*str). Ogni chiamata rimane sospesa sullo Stack fino al caso base (*str == '\\0'); al ritorno dallo srotolamento delle funzioni, i caratteri vengono stampati dall'ultimo al primo (\"gorp\")."
  },
  {
    "id": "M4-07",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "3.3 Lo Stack Frame e la Catastrofe dello Stack Overflow",
    "difficolta": "Intermedia",
    "domanda": "Cosa contiene ciascun Record di Attivazione (Stack Frame) allocato sullo Stack a ogni chiamata ricorsiva e cosa accade se la ricorsione è infinita o troppo profonda?",
    "codice": "",
    "opzioni": [
      "Contiene variabili locali, parametri della funzione e indirizzo di ritorno; l'esaurimento dello Stack provoca uno Stack Overflow e un Segmentation Fault",
      "Contiene solo l'indirizzo di ritorno; l'esaurimento dello Stack sposta automaticamente i frame nello Heap",
      "Contiene variabili globali e allocazioni malloc; l'esaurimento provoca un Memory Leak silenzioso senza terminazione",
      "Contiene esclusivamente i parametri passati per riferimento; il compilatore arresta la ricorsione dopo 1000 chiamate"
    ],
    "corretta": 0,
    "spiegazione": "Come spiegato nella sezione 3.3, ogni Stack Frame conserva variabili locali, parametri e indirizzo di ritorno. Se si esaurisce la dimensione fisica dello Stack (tipicamente circa 8 MB), si verifica uno Stack Overflow con terminazione immediata tramite Segmentation Fault."
  },
  {
    "id": "M4-08",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "3.4 Inefficienza e la Ricorsione di Coda (Tail Recursion)",
    "difficolta": "Avanzata",
    "domanda": "Perché la funzione ricorsiva classica fibonacci(n-1) + fibonacci(n-2) rallenta drasticamente già per n = 45, e quale caratteristica definisce invece la Tail Recursion (ricorsione di coda) ottimizzabile con gcc -O3?",
    "codice": "int fibonacci(int n) {\n    if (n == 0) return 0;\n    if (n == 1) return 1;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}",
    "opzioni": [
      "Fibonacci ha complessità O(N^2) per la copia dei frame; nella Tail Recursion il caso base deve trovarsi alla fine del corpo della funzione",
      "Fibonacci va in overflow di int; la Tail Recursion è una tecnica che usa puntatori a coda di lista per ridurre il tempo a O(log N)",
      "Fibonacci è lenta perché alloca array sullo Heap; nella Tail Recursion la chiamata ricorsiva deve essere eseguita esattamente due volte",
      "Fibonacci genera un albero di chiamate esponenziale O(2^N) ricalcolando gli stessi sottoproblemi; nella Tail Recursion la chiamata ricorsiva è l'ultimissima istruzione senza computazioni in sospeso, permettendo il riciclo dello Stack Frame (O(1) spazio)"
    ],
    "corretta": 3,
    "spiegazione": "La sezione 3.4 mostra che lo sdoppiamento ricorsivo di Fibonacci produce complessità temporale O(2^N). Nella Tail Recursion, invece, la chiamata ricorsiva è l'ultima operazione senza lavoro residuo al ritorno: con TCO (es. gcc -O3) il compilatore riutilizza lo stesso Stack Frame riducendo lo spazio sullo Stack a O(1)."
  },
  {
    "id": "M4-09",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "Esercizio 7: Ricerca Binaria Ricorsiva (recursive_binary_search.c)",
    "difficolta": "Intermedia",
    "domanda": "Nella funzione recursive binary search riportata sotto, cosa rappresentano le due chiamate ricorsive e quale condizione gestisce il caso base di elemento assente nell'array ordinato?",
    "codice": "int binary_search_ric(const int arr[], int low, int high, int target) {\n    if (low > high) {\n        return -1;\n    }\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == target) {\n        return mid;\n    }\n    if (arr[mid] > target) {\n        return binary_search_ric(arr, low, mid - 1, target);\n    } else {\n        return binary_search_ric(arr, mid + 1, high, target);\n    }\n}",
    "opzioni": [
      "Se arr[mid] > target esplora la metà destra; il caso base di assenza è arr[mid] != target",
      "Se arr[mid] > target esplora la metà sinistra [low, mid - 1], altrimenti la destra [mid + 1, high]; il caso base di assenza è low > high",
      "Esplora sempre entrambe le metà in parallelo; il caso base di assenza è mid == 0",
      "Se arr[mid] > target esplora [low, mid], includendo mid; il caso base di assenza è low == high"
    ],
    "corretta": 1,
    "spiegazione": "Se arr[mid] > target, il valore cercato può trovarsi solo nella sotto-porzione sinistra (indici da low a mid - 1); altrimenti nella destra (da mid + 1 a high). Quando l'intervallo diventa vuoto (low > high), l'elemento non è presente e la funzione restituisce -1."
  },
  {
    "id": "M4-10",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 12",
    "sezione": "Esercizio 8: Moltiplicazione Russa Ricorsiva (russian_multiplication.c)",
    "difficolta": "Avanzata",
    "domanda": "Tracciando l'esecuzione della chiamata prod_russo(12, 5), quale valore ha il parametro b al momento del raggiungimento del caso base (a == 1) e quali termini vengono sommati per ottenere 60?",
    "codice": "int prod_russo(int a, int b) {\n    if (a == 1) {\n        return b;\n    }\n    if (a % 2 != 0) {\n        return b + prod_russo(a / 2, b * 2);\n    } else {\n        return prod_russo(a / 2, b * 2);\n    }\n}",
    "opzioni": [
      "Al caso base b vale 20; vengono sommati 5 + 15 + 40 = 60",
      "Al caso base b vale 80; vengono sommati 20 + 40 = 60",
      "Al caso base b vale 40; vengono sommati 20 + 40 = 60",
      "Al caso base b vale 40; vengono sommati 5 + 10 + 45 = 60"
    ],
    "corretta": 2,
    "spiegazione": "La sequenza delle chiamate è: prod_russo(12, 5) [12 pari -> passa oltre] -> prod_russo(6, 10) [6 pari -> passa oltre] -> prod_russo(3, 20) [3 dispari -> somma 20 + ...] -> prod_russo(1, 40) [caso base -> ritorna 40]. Quindi al caso base b = 40 e il risultato finale è 20 + 40 = 60."
  },
  {
    "id": "M4-11",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "1.3 Inizializzazione e Assegnazione Magica",
    "difficolta": "Base",
    "domanda": "Cosa succede in C quando si esegue l'assegnamento diretto Esame backup = prog; tra due variabili struct dello stesso tipo?",
    "codice": "typedef struct {\n    char nome[50];\n    char codice[10];\n    int cfu;\n    int voto;\n} Esame;\n\nEsame prog = {\"Programmazione 1\", \"INF101\", 12, 30};\nEsame backup = prog;",
    "opzioni": [
      "Il compilatore effettua una copia fisica bit-a-bit di tutti i campi della struct (incluso l'array nome)",
      "Viene copiato soltanto l'indirizzo di memoria di prog, rendendo backup un alias",
      "Si verifica un errore di compilazione perché le struct contenenti array non sono assegnabili con =",
      "Vengono copiati solo i campi scalari cfu e voto, ma non gli array di char"
    ],
    "corretta": 0,
    "spiegazione": "Come illustrato nella sezione 1.3, a differenza degli array tradizionali, le struct in C possono essere copiate direttamente tramite l'operatore =: il compilatore esegue un dump bit-a-bit dell'intera area di memoria occupata dalla struct."
  },
  {
    "id": "M4-12",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "2.1 Passaggio per Valore vs Riferimento: L’Operatore Freccia (->)",
    "difficolta": "Intermedia",
    "domanda": "Data una funzione void stampa_rif(const Esame *e), perché l'espressione *e.voto genera un errore di compilazione mentre e->voto (o (*e).voto) è corretta?",
    "codice": "void stampa_rif(const Esame *e) {\n    // Qual è la sintassi corretta per accedere a voto?\n}",
    "opzioni": [
      "Perché l'operatore * non può mai essere applicato a una variabile di tipo struct",
      "Perché il qualificatore const impedisce l'uso dell'operatore di dereferenziazione *",
      "Perché l'operatore freccia -> dereferenzia e converte automaticamente la struct in tipo int",
      "Perché l'operatore punto . ha precedenza maggiore rispetto a *, quindi *e.voto viene interpretato come *(e.voto)"
    ],
    "corretta": 3,
    "spiegazione": "Come spiegato nella sezione 2.1 e nei quiz della Lezione 13, l'operatore punto . ha precedenza maggiore dell'operatore *. Senza parentesi, *e.voto tenta di accedere al campo voto del puntatore e prima di dereferenziare. Si deve scrivere (*e).voto oppure usare lo zucchero sintattico e->voto."
  },
  {
    "id": "M4-13",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "2.2 Sotto il Cofano: Padding e Allineamento (Data Alignment)",
    "difficolta": "Avanzata",
    "domanda": "Su un'architettura a 64-bit con regole standard di allineamento (char = 1 byte, int = 4 byte, double = 8 byte), quanto valgono rispettivamente sizeof(ProvaA) e sizeof(ProvaB)?",
    "codice": "typedef struct {\n    char c;\n    double d;\n    int i;\n} ProvaA;\n\ntypedef struct {\n    double d;\n    int i;\n    char c;\n} ProvaB;",
    "opzioni": [
      "13 byte e 13 byte",
      "24 byte e 16 byte",
      "16 byte e 16 byte",
      "24 byte e 13 byte"
    ],
    "corretta": 1,
    "spiegazione": "In ProvaA: c (offset 0), 7 byte di padding per allineare d a multiplo di 8 (offset 8..15), i (offset 16..19), 4 byte di padding finale per allineare l'intera struct a 8 -> 24 byte. In ProvaB: d (0..7), i (8..11), c (12), 3 byte di padding finale -> 16 byte."
  },
  {
    "id": "M4-14",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "2.4 Unioni (union): Più Interpretazioni della Stessa Memoria",
    "difficolta": "Avanzata",
    "domanda": "Considerando la definizione della \"tagged union\" riportata sotto su sistema a 64-bit, quanto vale sizeof(Number), quanto vale sizeof(Dato) e perché è indispensabile il campo tipo?",
    "codice": "typedef union { int intero; double reale; } Number;\ntypedef enum { INTERO, REALE } TipoNumero;\ntypedef struct {\n    TipoNumero tipo;\n    Number val;\n} Dato;",
    "opzioni": [
      "sizeof(Number) == 12, sizeof(Dato) == 16; tipo serve solo per ottimizzare il padding",
      "sizeof(Number) == 8, sizeof(Dato) == 12; tipo impedisce alla union di sovrascrivere i byte",
      "sizeof(Number) == 8, sizeof(Dato) == 16; tipo è necessario perché la union non ricorda quale campo è stato scritto per ultimo",
      "sizeof(Number) == 4, sizeof(Dato) == 8; tipo converte automaticamente int in double"
    ],
    "corretta": 2,
    "spiegazione": "Come spiegato nella sezione 2.4, tutti i campi di una union condividono lo stesso indirizzo di partenza, quindi sizeof(Number) è la dimensione del campo più grande (double = 8 byte). In Dato, dopo tipo (4 byte) ci sono 4 byte di padding per allineare val (8 byte), dando 16 byte totali. Il campo tipo è indispensabile perché la union da sola non tiene traccia del campo attivo."
  },
  {
    "id": "M4-15",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "2.3 Enumerazioni (enum): Un tocco di leggibilità",
    "difficolta": "Base",
    "domanda": "Nella seguente definizione di enumerazione, quali valori interi vengono assegnati di default dal compilatore a IN_CORSO, SUPERATO e BOCCIATO?",
    "codice": "typedef enum {\n    IN_CORSO,\n    SUPERATO,\n    BOCCIATO\n} StatoEsame;",
    "opzioni": [
      "0, 1, 2",
      "1, 2, 3",
      "-1, 0, 1",
      "0, 2, 4"
    ],
    "corretta": 0,
    "spiegazione": "La sezione 2.3 stabilisce che le enumerazioni associano identificatori mnemonici a costanti intere incrementali partendo di default da 0 (quindi IN_CORSO = 0, SUPERATO = 1, BOCCIATO = 2)."
  },
  {
    "id": "M4-16",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "3.3 Accesso Diretto",
    "difficolta": "Intermedia",
    "domanda": "Su architettura x86-64, data la struct Esame riportata sotto (senza campo codice), qual è la sua dimensione sizeof(Esame) considerando l'allineamento e a quale offset in byte inizia il secondo record (indice 1) in \"database.bin\"?",
    "codice": "typedef struct {\n    char nome[50];\n    int cfu;\n    int voto;\n} Esame;",
    "opzioni": [
      "58 byte; il record di indice 1 inizia all'offset 58",
      "64 byte; il record di indice 1 inizia all'offset 64",
      "68 byte; il record di indice 1 inizia all'offset 68",
      "60 byte; il record di indice 1 inizia all'offset 60"
    ],
    "corretta": 3,
    "spiegazione": "Come specificato nella nota della sezione 3.3, su x86-64 la struct Esame occupa 60 byte (50 byte per nome + 2 byte di padding per allineare int cfu a multiplo di 4 + 4 byte cfu + 4 byte voto). Il record di indice 1 inizia all'offset 1 * 60 = 60."
  },
  {
    "id": "M4-17",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "Esercizio 10: Aggiornamento Diretto su File Binario (aggiorna_record.c)",
    "difficolta": "Avanzata",
    "domanda": "Nel programma aggiorna_record.c per modificare in loco un record su file binario aperto in modalità \"r+b\", perché è obbligatorio invocare una seconda volta fseek prima della fwrite?",
    "codice": "fseek(fp, indice * sizeof(Studente), SEEK_SET);\nStudente s;\nfread(&s, sizeof(Studente), 1, fp);\ns.media = nuova_media;\nfseek(fp, indice * sizeof(Studente), SEEK_SET);\nfwrite(&s, sizeof(Studente), 1, fp);",
    "opzioni": [
      "Perché la modalità \"r+b\" azzera automaticamente la posizione del cursore dopo ogni operazione di lettura",
      "Perché la precedente chiamata a fread ha fatto avanzare il cursore del file di sizeof(Studente) byte sul record successivo",
      "Perché la modifica di s.media in RAM sposta anche la testina sul disco",
      "Perché fwrite accetta l'indirizzo di scrittura solo immediatamente dopo una chiamata a SEEK_SET"
    ],
    "corretta": 1,
    "spiegazione": "Come spiegato nell'Esercizio 10 della Lezione 13, la chiamata a fread legge sizeof(Studente) byte e fa avanzare il cursore interno del file al record seguente. Senza la seconda fseek, fwrite sovrascriverebbe il record sbagliato (quello successivo)."
  },
  {
    "id": "M4-18",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "4.1 Il problema irrisolvibile: Variabili Locali e Dangling Pointer",
    "difficolta": "Base",
    "domanda": "Perché la funzione genera_fibonacci_sbagliato, che dichiara int seq[n]; e restituisce return seq;, provoca un warning del compilatore e un crash o valori spazzatura a runtime?",
    "codice": "int* genera_fibonacci_sbagliato(int n) {\n    int seq[n];\n    // ...\n    return seq;\n}",
    "opzioni": [
      "Perché gli array in C non possono mai essere restituiti nemmeno se allocati nello Heap",
      "Perché il ciclo for supera sempre la dimensione n dell'array",
      "Perché seq risiede nello Stack Frame della funzione, che viene invalidato al return lasciando un dangling pointer",
      "Perché gli array di tipo int nello Stack sono sempre di sola lettura"
    ],
    "corretta": 2,
    "spiegazione": "Nella sezione 4.1 si spiega che le variabili locali nello Stack nascono e muoiono con lo scope della funzione: al return lo Stack Frame viene rimosso e l'indirizzo restituito diventa un Dangling Pointer verso memoria non più riservata."
  },
  {
    "id": "M4-19",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "4.3 Le Chiavi dello Heap: malloc e free",
    "difficolta": "Intermedia",
    "domanda": "Dopo aver allocato memoria nello Heap con malloc e averla rilasciata tramite free(fib);, quale buona pratica viene raccomandata nella Lezione 13 e cosa succede invece se si dimentica di chiamare free?",
    "codice": "free(fib);\n// Istruzione raccomandata qui",
    "opzioni": [
      "Impostare fib = NULL; per evitare dangling pointer; dimenticare free causa un Memory Leak nello Heap",
      "Chiamare una seconda volta free(fib); per azzerare i bit; dimenticare free causa uno Stack Overflow",
      "Impostare *fib = 0; per liberare il puntatore; dimenticare free causa un errore di compilazione",
      "Non fare nulla perché free imposta automaticamente fib a NULL; dimenticare free causa la perdita dell'eseguibile"
    ],
    "corretta": 0,
    "spiegazione": "La sezione 4.3 sottolinea che dimenticare di liberare la memoria Heap genera un Memory Leak (memoria bloccata e indisponibile) e che dopo free(fib) è buona norma impostare fib = NULL per impedire il riutilizzo accidentale di un Dangling Pointer."
  },
  {
    "id": "M4-20",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "5.2 calloc: Allocazione con Inizializzazione a Zero",
    "difficolta": "Base",
    "domanda": "Qual è la differenza fondamentale tra la chiamata malloc(10 * sizeof(int)) e la chiamata calloc(10, sizeof(int))?",
    "codice": "int *a = (int*) malloc(10 * sizeof(int));\nint *b = (int*) calloc(10, sizeof(int));",
    "opzioni": [
      "malloc alloca nello Heap mentre calloc alloca nello Stack",
      "calloc ridimensiona automaticamente l'array se supera 10 elementi",
      "malloc restituisce NULL in caso di fallimento mentre calloc solleva un'eccezione",
      "malloc lascia inalterati i valori preesistenti in memoria (spazzatura), mentre calloc pulisce a zero tutti i bit allocati"
    ],
    "corretta": 3,
    "spiegazione": "Come indicato nella sezione 5.2, a differenza di malloc che lascia intatto il contenuto preesistente (valori spazzatura), calloc accetta numero di elementi e dimensione di ciascuno e inizializza a zero tutti i bit della memoria allocata."
  },
  {
    "id": "M4-21",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "5.3 Ridimensionare la memoria: realloc",
    "difficolta": "Avanzata",
    "domanda": "Perché nello schema d'uso sicuro di realloc si utilizza un puntatore temporaneo nuovo invece di scrivere direttamente fib = (int*) realloc(fib, ...)?",
    "codice": "int *nuovo = (int*) realloc(fib, (n + 1) * sizeof(int));\nif (nuovo != NULL) {\n    fib = nuovo;\n} else {\n    // Gestione errore\n}",
    "opzioni": [
      "Perché realloc restituisce sempre un puntatore di tipo char* incompatibile con fib",
      "Perché se realloc fallisce restituisce NULL lasciando integro il blocco originale: sovrascrivere fib causerebbe un memory leak perdendone l'indirizzo",
      "Perché realloc non dealloca mai il vecchio blocco nemmeno quando esegue un trasloco",
      "Perché in C è vietato passare e riassegnare lo stesso puntatore nella stessa istruzione"
    ],
    "corretta": 1,
    "spiegazione": "La sezione 5.3 spiega che in caso di RAM insufficiente realloc restituisce NULL lasciando valido il puntatore originario. Riassegnando direttamente fib = realloc(fib, ...) si perderebbe l'unico riferimento ai vecchi dati, causando un memory leak."
  },
  {
    "id": "M4-22",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "6.2 Il Nodo Autoreferenziale",
    "difficolta": "Intermedia",
    "domanda": "All'interno della definizione di un nodo autoreferenziale, perché è obbligatorio scrivere struct Nodo *prossimo; anziché Nodo *prossimo;?",
    "codice": "typedef struct Nodo {\n    int dato;\n    struct Nodo *prossimo;\n} Nodo;",
    "opzioni": [
      "Perché gli alias typedef non possono mai essere usati con i puntatori",
      "Perché Nodo è riservato esclusivamente a variabili allocate nello Stack",
      "Perché al momento della dichiarazione del campo interno l'alias Nodo non è ancora stato registrato dal compilatore",
      "Perché struct Nodo * occupa 4 byte mentre Nodo * occupa 8 byte"
    ],
    "corretta": 2,
    "spiegazione": "Come chiarito nella sezione 6.2, dentro il corpo della struct l'alias Nodo (posto dopo la graffa chiusa) non è ancora stato registrato dal compilatore, quindi occorre usare la forma completa struct Nodo *prossimo."
  },
  {
    "id": "M4-23",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 13",
    "sezione": "Esercizio 19: Matrice Lineare Dinamica (Row-Major Order)",
    "difficolta": "Intermedia",
    "domanda": "Avendo linearizzato una matrice di R = 3 righe e C = 4 colonne in un array monodimensionale dinamico int *mat nello Heap, qual è la formula Row-Major Order per accedere all'elemento di riga i e colonna j?",
    "codice": "int *mat = (int*) malloc(R * C * sizeof(int));",
    "opzioni": [
      "mat[i * C + j]",
      "mat[j * R + i]",
      "mat[i * R + j]",
      "mat[(i + j) * C]"
    ],
    "corretta": 0,
    "spiegazione": "Nell'Esercizio 19 della Lezione 13 la linearizzazione Row-Major Order mappa le coordinate bidimensionali (i, j) nell'indice monodimensionale i * C + j, poiché ogni riga contiene C elementi."
  },
  {
    "id": "M4-24",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "1. La Struttura Logica della Lista",
    "difficolta": "Base",
    "domanda": "Quali sono due conseguenze dirette della mancanza di contiguità fisica nelle liste concatenate semplici rispetto agli array, e cosa comporta perdere l'indirizzo salvato nel puntatore di testa head?",
    "codice": "",
    "opzioni": [
      "Consumo zero di memoria extra ma obbligo di ordinamento; perdere head sposta i nodi nello Stack",
      "Accesso casuale O(1) tramite indice ma impossibilità di usare malloc; perdere head libera automaticamente i nodi",
      "Inserimento in testa O(1) senza shifting ma perdita dell'accesso casuale diretto; perdere head azzera il campo dato del primo nodo",
      "Assenza di accesso casuale diretto e consumo extra di memoria per i puntatori; perdere head genera un memory leak irreversibile di tutti i nodi"
    ],
    "corretta": 3,
    "spiegazione": "Come riassunto nei quiz e nella sezione 1 della Lezione 14, le liste rinunciano alla contiguità (niente accesso casuale tramite indice) e richiedono memoria extra per i puntatori di collegamento. Poiché nello Heap i nodi sono raggiungibili solo a partire da head, perderne l'indirizzo rende l'intera lista irrecuperabile (memory leak)."
  },
  {
    "id": "M4-25",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "3.2 Inserimento in Coda",
    "difficolta": "Intermedia",
    "domanda": "Nella funzione inserisci_coda su una lista non vuota, perché la condizione del ciclo while è corrente->prossimo != NULL anziché corrente != NULL?",
    "codice": "Nodo *corrente = testa;\nwhile (corrente->prossimo != NULL) {\n    corrente = corrente->prossimo;\n}\ncorrente->prossimo = nuovo;",
    "opzioni": [
      "Perché altrimenti si saltano i nodi con valore pari a 0",
      "Perché occorre fermarsi esattamente sull'ultimo nodo valido per poterne modificare il campo prossimo",
      "Perché se corrente diventasse NULL, nuovo verrebbe inserito in testa alla lista",
      "Perché il compilatore C impedisce il confronto tra un puntatore struct e NULL"
    ],
    "corretta": 1,
    "spiegazione": "Come spiegato nei quiz della sezione 9.1, se il ciclo continuasse fino a corrente == NULL avremmo superato la fine della lista e non avremmo più un riferimento all'ultimo nodo su cui agganciare il puntatore al nuovo nodo."
  },
  {
    "id": "M4-26",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "3.3 Inserimento Ordinato",
    "difficolta": "Avanzata",
    "domanda": "Nell'inserimento ordinato in lista semplice crescente, perché si adottano due puntatori sfalsati (precedente e corrente) e quando viene eseguito il caso iniziale testa == NULL || valore < testa->dato?",
    "codice": "if (testa == NULL || valore < testa->dato) {\n    nuovo->prossimo = testa;\n    return nuovo;\n}\nNodo *precedente = testa;\nNodo *corrente = testa->prossimo;\nwhile (corrente != NULL && corrente->dato < valore) {\n    precedente = corrente;\n    corrente = corrente->prossimo;\n}\nprecedente->prossimo = nuovo;\nnuovo->prossimo = corrente;",
    "opzioni": [
      "I due puntatori servono a ordinare la lista in modo decrescente; il caso iniziale scatta solo quando la lista contiene più di due elementi",
      "I due puntatori dimezzano il numero di iterazioni del ciclo; il caso iniziale gestisce solo l'inserimento in coda",
      "Perché la lista semplice è monodirezionale e non si può tornare indietro per aggiornare il predecessore; il caso iniziale gestisce lista vuota o inserimento davanti alla testa attuale",
      "Perché precedente punta sempre all'ultimo nodo e corrente al primo; il caso iniziale serve a prevenire duplicati"
    ],
    "corretta": 2,
    "spiegazione": "La sezione 3.3 spiega che, essendo la lista semplice a senso unico, superato il punto di inserimento non è possibile tornare indietro; i due puntatori sfalsati mantengono il collegamento al nodo precedente. Il controllo iniziale gestisce i due casi in cui cambia la testa (lista vuota o nuovo valore minore della testa)."
  },
  {
    "id": "M4-27",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "4.4 Deallocazione dell’Intera Lista",
    "difficolta": "Intermedia",
    "domanda": "Cosa accadrebbe se nella funzione svuota_lista si sostituisse il corpo del while con free(corrente); corrente = corrente->prossimo; senza salvare prima il puntatore successore?",
    "codice": "void svuota_lista(Nodo *testa) {\n    Nodo *corrente = testa;\n    while (corrente != NULL) {\n        Nodo *successore = corrente->prossimo;\n        free(corrente);\n        corrente = successore;\n    }\n}",
    "opzioni": [
      "Si accederebbe a memoria già liberata perdendo in modo sicuro l'indirizzo del resto della lista (memory leak / comportamento indefinito)",
      "La funzione deallocherebbe correttamente tutti i nodi ma in ordine inverso",
      "Il compilatore C emetterebbe un errore di sintassi bloccante su free(corrente)",
      "Tutti i nodi verrebbero spostati automaticamente nello Stack prima di essere liberati"
    ],
    "corretta": 0,
    "spiegazione": "Come evidenziato nella sezione 4 e nei quiz della Lezione 14, liberare il nodo distrugge la validità del suo campo prossimo. Salvare successore = corrente->prossimo prima di free(corrente) è tassativo per non perdere il collegamento al resto della lista."
  },
  {
    "id": "M4-28",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "Esercizio 6: Inversione In-Place di una Lista (Reverse)",
    "difficolta": "Avanzata",
    "domanda": "Nella funzione inverti_lista applicata alla lista [10] -> [20] -> [30] -> NULL, quale nodo viene restituito alla fine dal return precedente; e quanti nuovi nodi vengono allocati nello Heap?",
    "codice": "Nodo* inverti_lista(Nodo *testa) {\n    Nodo *precedente = NULL;\n    Nodo *corrente = testa;\n    Nodo *successore = NULL;\n    while (corrente != NULL) {\n        successore = corrente->prossimo;\n        corrente->prossimo = precedente;\n        precedente = corrente;\n        corrente = successore;\n    }\n    return precedente;\n}",
    "opzioni": [
      "Restituisce il nodo [10] e alloca 3 nuovi nodi",
      "Restituisce NULL e alloca 3 nuovi nodi",
      "Restituisce il nodo [30] e alloca 1 nodo temporaneo nello Heap",
      "Restituisce il nodo [30] (che diventa la nuova testa) e non alloca nessun nuovo nodo (0 allocazioni)"
    ],
    "corretta": 3,
    "spiegazione": "L'Esercizio 6 esegue l'inversione in-place senza allocare nuovi nodi nello Heap: ad ogni iterazione inverte corrente->prossimo verso precedente. Al termine del ciclo corrente vale NULL e precedente punta all'ultimo nodo originale ([30]), nuova testa di [30] -> [20] -> [10] -> NULL."
  },
  {
    "id": "M4-29",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "Esercizio 9: Individuazione del Nodo Mediano (Puntatori Veloce e Lento)",
    "difficolta": "Avanzata",
    "domanda": "Applicando trova_mediano alla lista di lunghezza pari [10] -> [20] -> [30] -> [40] -> NULL, quale nodo viene restituito e quante iterazioni compie il ciclo while?",
    "codice": "Nodo* trova_mediano(Nodo *testa) {\n    if (testa == NULL) return NULL;\n    Nodo *lento = testa;\n    Nodo *veloce = testa;\n    while (veloce->prossimo != NULL && veloce->prossimo->prossimo != NULL) {\n        lento = lento->prossimo;\n        veloce = veloce->prossimo->prossimo;\n    }\n    return lento;\n}",
    "opzioni": [
      "Restituisce [30] dopo 2 iterazioni",
      "Restituisce [20] dopo 1 iterazione",
      "Restituisce [10] dopo 0 iterazioni",
      "Restituisce [40] dopo 2 iterazioni"
    ],
    "corretta": 1,
    "spiegazione": "All'inizio lento e veloce puntano a [10]. Iterazione 1: veloce->prossimo ([20]) != NULL e veloce->prossimo->prossimo ([30]) != NULL, quindi lento passa a [20] e veloce a [30]. Al controllo successivo veloce->prossimo ([40]) != NULL ma veloce->prossimo->prossimo == NULL: il ciclo termina e restituisce [20], il primo dei due nodi centrali."
  },
  {
    "id": "M4-30",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "5. Il Concetto di Tipo di Dato Astratto (ADT)",
    "difficolta": "Base",
    "domanda": "Che cosa caratterizza un Tipo di Dato Astratto (Abstract Data Type - ADT) secondo la Lezione 14?",
    "codice": "",
    "opzioni": [
      "È una struct che non contiene campi ma solo puntatori void*",
      "È una struttura dati allocabile esclusivamente nello Stack",
      "È una descrizione logica definita da dati, operazioni consentite e regole d'accesso, che nasconde l'implementazione fisica dietro un'interfaccia pubblica",
      "È una macro del preprocessore per generare liste doppiamente concatenate"
    ],
    "corretta": 2,
    "spiegazione": "La sezione 5 definisce l'ADT come un modello logico che specifica dati, operazioni consentite e regole d'accesso, separandoli dall'implementazione fisica (array o lista) nascosta dietro un'interfaccia di funzioni (incapsulamento ed astrazione)."
  },
  {
    "id": "M4-31",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "6.2 Implementazione di una Pila in C",
    "difficolta": "Intermedia",
    "domanda": "Nell'implementazione di una Pila (Stack) tramite lista concatenata semplice, perché si fa coincidere la cima con la testa della lista e cosa indica il ritorno false da parte della funzione pop?",
    "codice": "bool pop(Pila *p, int *valore_estratto) {\n    if (is_empty_pila(*p)) {\n        return false;\n    }\n    Nodo *da_eliminare = *p;\n    *valore_estratto = da_eliminare->dato;\n    *p = (*p)->prossimo;\n    free(da_eliminare);\n    return true;\n}",
    "opzioni": [
      "Per eseguire push e pop in tempo costante O(1) senza scorrere la lista; false segnala un Underflow (pila vuota)",
      "Per garantire la logica FIFO; false segnala che la memoria Heap è esaurita",
      "Per risparmiare il puntatore NULL nell'ultimo nodo; false segnala che l'elemento estratto vale 0",
      "Per poter usare l'operatore [] sui nodi della pila; false segnala uno Stack Overflow"
    ],
    "corretta": 0,
    "spiegazione": "Come spiegato nella sezione 6.2, operando in testa alla lista semplice sia push che pop avvengono in O(1) senza scansioni. Quando pop viene invocata su una pila vuota (is_empty_pila(*p) vera), restituisce false segnalando una condizione di Underflow."
  },
  {
    "id": "M4-32",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "7.3 Implementazione di una Coda in C",
    "difficolta": "Avanzata",
    "domanda": "In una Coda (FIFO) ottimizzata con struct di controllo avente due puntatori head e tail, qual è la complessità di enqueue e dequeue, e perché in dequeue è necessario azzerare c->tail = NULL quando c->head diventa NULL?",
    "codice": "bool dequeue(Coda *c, int *valore_estratto) {\n    if (is_empty_coda(c)) return false;\n    NodoCoda *da_eliminare = c->head;\n    *valore_estratto = da_eliminare->dato;\n    c->head = c->head->prossimo;\n    if (c->head == NULL) {\n        c->tail = NULL;\n    }\n    free(da_eliminare);\n    return true;\n}",
    "opzioni": [
      "Entrambe O(N); c->tail = NULL serve a dimezzare la dimensione della struct Coda",
      "enqueue è O(N) e dequeue è O(1); c->tail = NULL serve a evitare che head punti al nodo eliminato",
      "enqueue è O(1) e dequeue è O(N); c->tail = NULL serve solo se la coda aveva almeno 2 elementi",
      "Entrambe O(1); se l'ultimo nodo è stato rimosso e liberato con free, senza c->tail = NULL il puntatore tail resterebbe pendente verso memoria deallocata"
    ],
    "corretta": 3,
    "spiegazione": "Con i due puntatori head e tail, sia enqueue in coda sia dequeue in testa richiedono tempo costante O(1). Quando viene estratto l'unico nodo rimasto (c->head diventa NULL), tail puntava ancora a quel nodo che sta per essere liberato con free: azzerarlo evita un dangling pointer."
  },
  {
    "id": "M4-33",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Lezione 14",
    "sezione": "8.3 Rimozione Istantanea",
    "difficolta": "Intermedia",
    "domanda": "In una Lista Doppiamente Concatenata, possedendo già il puntatore esatto da_eliminare al nodo da rimuovere, qual è la complessità temporale della funzione rimuovi_nodo_doppio e qual è il principale trade-off di questa struttura?",
    "codice": "",
    "opzioni": [
      "Complessità O(N) perché bisogna comunque cercare il predecessore; trade-off: impossibile inserire in testa",
      "Complessità O(1) perché il nodo conosce sia precedente che prossimo; trade-off: maggiore consumo di memoria (2 puntatori per nodo) e codice più complesso (fino a 4 puntatori da aggiornare)",
      "Complessità O(log N); trade-off: i nodi devono essere contigui in RAM",
      "Complessità O(1); trade-off: le liste doppie non possono essere allocate nello Heap con malloc"
    ],
    "corretta": 1,
    "spiegazione": "Le sezioni 8.3 e 8.4 mostrano che, grazie ai puntatori bidirezionali, la rimozione di un nodo noto avviene in O(1) senza scansioni. Di contro, ogni nodo memorizza due puntatori (8 byte ciascuno a 64 bit) e la gestione richiede l'aggiornamento di un massimo di 4 puntatori."
  },
  {
    "id": "M4-34",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 7",
    "sezione": "1. lab7-demo (Live Coding in Aula)",
    "difficolta": "Base",
    "domanda": "Quale obiettivo didattico e applicativo caratterizza l'esercizio career_bin.c proposto nella sezione lab7-demo del Laboratorio 7?",
    "codice": "",
    "opzioni": [
      "Implementare un algoritmo di ricerca binaria ricorsiva su file di testo",
      "Ordinare una lista doppiamente concatenata di stringhe lette da tastiera",
      "Creare, caricare e analizzare un archivio binario di esami sostenuti combinando struct, enum, memoria dinamica e file binari",
      "Simulare una pila LIFO mediante array statici senza uso di struct"
    ],
    "corretta": 2,
    "spiegazione": "Nella sezione 1 del Laboratorio 7, lab7-demo (career_bin.c) consolida l'uso di struct, enum, memoria dinamica e file binari per creare, caricare e analizzare un archivio binario di esami sostenuti con statistiche sulla carriera e stampa."
  },
  {
    "id": "M4-35",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 7",
    "sezione": "2. lab7-assignment (Esercitazione Autonoma)",
    "difficolta": "Intermedia",
    "domanda": "Quale flusso di operazioni gestisce il programma inventory.c nell'esercitazione autonoma del Laboratorio 7?",
    "codice": "",
    "opzioni": [
      "Importa articoli tramite parsing di righe da file di testo in un array dinamico di struct, li salva in un file binario compatto, consente stampa, aggiornamento della quantità ed esportazione testuale",
      "Legge esclusivamente file binari a record variabile tramite ricorsione di coda senza mai interagire con file di testo",
      "Gestisce una coda FIFO di articoli in memoria statica con operazioni ENQUEUE e DEQUEUE lette da riga di comando",
      "Esegue il dump della memoria Stack su file di testo ignorando l'allocazione dinamica"
    ],
    "corretta": 0,
    "spiegazione": "La sezione 2 del Laboratorio 7 descrive inventory.c come un gestore di inventario con array dinamico di strutture che importa articoli da file di testo (parsing di righe testuali), li memorizza in binario compatto, permette stampa, aggiornamento della quantità ed esportazione in formato testuale."
  },
  {
    "id": "M4-36",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 8",
    "sezione": "1. lab8-demo (Live Coding in Aula)",
    "difficolta": "Base",
    "domanda": "Come opera il programma stack_test.c affrontato nella sezione lab8-demo del Laboratorio 8?",
    "codice": "",
    "opzioni": [
      "È un programma interattivo da tastiera che utilizza una lista doppiamente concatenata FIFO",
      "È un programma che serializza una coda di stringhe in un file binario tramite fwrite",
      "È un programma che implementa la ricerca binaria ricorsiva su un array dinamico letto da standard input",
      "È un programma non interattivo che legge da file di testo una sequenza di comandi PUSH, POP e TOP eseguendoli su una pila dinamica (lista semplicemente concatenata LIFO) e producendo un log su stdout"
    ],
    "corretta": 3,
    "spiegazione": "La sezione 1 del Laboratorio 8 descrive stack_test.c come un programma non interattivo che legge da file una sequenza di comandi PUSH, POP e TOP, eseguendoli su una pila dinamica realizzata con lista semplicemente concatenata LIFO e producendo un log su standard output."
  },
  {
    "id": "M4-37",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 8",
    "sezione": "2. lab8-assignment (Esercitazione Autonoma)",
    "difficolta": "Intermedia",
    "domanda": "Quali caratteristiche e operazioni prevede l'esercizio todo_list.c del Laboratorio 8?",
    "codice": "",
    "opzioni": [
      "Una coda di interi letta da file binario con operazioni esclusivamente di lettura tramite fseek",
      "Una lista concatenata di task con stato di completamento, costruita da un numero iniziale di elementi da standard input e modificata tramite operazioni DONE, DEL e ADD con indici dinamici",
      "Una matrice linearizzata nello Heap con operazioni PUSH, POP e TOP lette da file di testo",
      "Un archivio statico di record a dimensione fissa da 50 byte ordinato mediante ricorsione di coda"
    ],
    "corretta": 1,
    "spiegazione": "La sezione 2 del Laboratorio 8 descrive todo_list.c come l'implementazione di una lista di task con stato di completamento, costruita da un numero iniziale di elementi da standard input e modificata tramite operazioni DONE, DEL e ADD con gestione degli indici dinamici."
  },
  {
    "id": "M4-38",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 8",
    "sezione": "3. Esercizio aggiuntivo: Bubble Sort su Lista (ordina_lista.c)",
    "difficolta": "Avanzata",
    "domanda": "Nell'esercizio aggiuntivo ordina_lista.c (Bubble Sort su lista concatenata semplice), perché si preferisce l'Opzione A (swap dei dati) rispetto all'Opzione B (swap dei puntatori) e a cosa serve il puntatore limite?",
    "codice": "while (corrente->prossimo != limite) {\n    if (corrente->dato > corrente->prossimo->dato) {\n        int temp = corrente->dato;\n        corrente->dato = corrente->prossimo->dato;\n        corrente->prossimo->dato = temp;\n        scambiato = true;\n    }\n    corrente = corrente->prossimo;\n}\nlimite = corrente;",
    "opzioni": [
      "L'Opzione A scambia solo i valori dei campi dato lasciando i nodi fermi nello Heap (evitando di aggiornare fino a 4 puntatori per scambio); limite delimita la coda già ordinata per fermare prima la scansione successiva",
      "L'Opzione A alloca una nuova lista ordinata nello Stack; limite indica la testa della lista",
      "L'Opzione A richiede una lista doppiamente concatenata; limite serve a prevenire la ricorsione infinita",
      "L'Opzione A ha complessità O(1) rispetto a O(N^2); limite conta il numero totale di nodi nello Heap"
    ],
    "corretta": 0,
    "spiegazione": "Nella sezione 3 del Laboratorio 8 si consiglia l'Opzione A (chirurgia del payload: scambiare solo i campi dato lasciando invariati i puntatori) perché lo scambio dei puntatori aggiorna fino a 4 indirizzi con alto rischio di perdere nodi o creare cicli. Il puntatore limite ferma la scansione prima della porzione finale già consolidata."
  },
  {
    "id": "EX-01",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 1: getParams e argc/argv",
    "difficolta": "Base",
    "domanda": "Nel compito 'Artigiani' (25 Settembre 2026), il programma deve ricevere da riga di comando i nomi di due file (es. ./artigiani input myout). Quale controllo su argc è corretto nella funzione getParams?",
    "codice": "Params getParams(int argc, char *argv[]) {\n    if (argc != 3) {\n        fprintf(stderr, \"Errore: uso corretto -> %s <nome_input> <nome_output>\\n\", argv[0]);\n        exit(EXIT_FAILURE);\n    }\n    ...\n}",
    "opzioni": [
      "argc != 2, perché l'utente passa 2 parametri",
      "argc != 3, perché argv[0] è il nome dell'eseguibile, argv[1] l'input e argv[2] l'output",
      "argc < 2, perché il file di output è sempre facoltativo",
      "argc == 4, perché va contato anche il terminatore NULL finale"
    ],
    "corretta": 1,
    "spiegazione": "In C argv[0] contiene sempre il nome/percorso del programma stesso. Per avere 2 parametri passati dall'utente (argv[1] e argv[2]), argc deve valere esattamente 3."
  },
  {
    "id": "EX-02",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Step 0: Dimensionamento Buffer Stringhe",
    "difficolta": "Base",
    "domanda": "La traccia specifica che nome e cognome hanno al massimo 10 caratteri e i nomi dei file senza estensione al massimo 15 caratteri (a cui va aggiunto \".txt\"). Perché le costanti sono definite come MAX_STR_LEN 11 e MAX_FILE_LEN 20?",
    "codice": "#define MAX_PARAM_LEN 15\n#define MAX_FILE_LEN 20   /* 15 caratteri + \".txt\" (4) + '\\0' (1) */\n#define MAX_STR_LEN 11    /* 10 caratteri + '\\0' (1) */",
    "opzioni": [
      "Per riservare 1 byte obbligatorio al terminatore nullo '\\0' (e 4 byte per \".txt\" nei nomi dei file)",
      "Per evitare il padding della struct Artigiano sui sistemi a 64 bit",
      "Perché fscanf inserisce automaticamente uno spazio finale dopo ogni stringa letta",
      "Perché il linguaggio C indicizza gli array di char a partire da 1"
    ],
    "corretta": 0,
    "spiegazione": "Ogni stringa C deve terminare con il carattere nullo '\\0' (1 byte). Quindi 10 caratteri richiedono 10 + 1 = 11 byte, mentre 15 caratteri + \".txt\" (4) + '\\0' (1) richiedono 20 byte."
  },
  {
    "id": "EX-03",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 1: snprintf e Controllo Esistenza File",
    "difficolta": "Intermedia",
    "domanda": "In getParams, perché si usa snprintf(p.input, MAX_FILE_LEN, \"%s.txt\", argv[1]) e si apre subito il file con fopen(p.input, \"r\")?",
    "codice": "snprintf(p.input, MAX_FILE_LEN, \"%s.txt\", argv[1]);\nFILE *test = fopen(p.input, \"r\");\nif (test == NULL) {\n    fprintf(stderr, \"Errore: impossibile aprire '%s'.\\n\", p.input);\n    exit(EXIT_FAILURE);\n}\nfclose(test);",
    "opzioni": [
      "snprintf evita buffer overflow limitando i byte scritti a MAX_FILE_LEN; fopen in \"r\" verifica che il file esista e sia leggibile, stampando su stderr in caso di NULL",
      "snprintf alloca dinamicamente la stringa sullo Heap; fopen in \"r\" crea automaticamente il file se manca",
      "snprintf converte argv[1] in intero; fopen in \"r\" legge tutte le righe del file in p.input",
      "snprintf sostituisce strcpy solo su Windows; fopen controlla che il file di output non esista già"
    ],
    "corretta": 0,
    "spiegazione": "snprintf garantisce di non superare la capienza del buffer (MAX_FILE_LEN). Aprire in modalità \"r\" restituisce NULL se il file di input non esiste: in tal caso si segnala l'errore su stderr e si termina con exit(EXIT_FAILURE)."
  },
  {
    "id": "EX-04",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 2: Funzione media(Artigiano a)",
    "difficolta": "Base",
    "domanda": "Nella funzione media(Artigiano a), cosa accadrebbe calcolando return a.pezzi / a.ordini; senza il cast esplicito (float) su pezzi = 150 e ordini = 48?",
    "codice": "float media(Artigiano a) {\n    if (a.ordini == 0) return 0.0f;\n    return (float)a.pezzi / (float)a.ordini;\n}",
    "opzioni": [
      "Restituirebbe 3.125 correttamente perché il tipo di ritorno della funzione è float",
      "Eseguirebbe la divisione intera troncando il risultato a 3 (convertito poi in 3.0f) prima del return",
      "Genererebbe un errore di compilazione con -Wall -Wextra",
      "Provocherebbe un comportamento indefinito per overflow"
    ],
    "corretta": 1,
    "spiegazione": "Poiché a.pezzi e a.ordini sono entrambi int, senza almeno un cast a (float) il C esegue una divisione intera: 150 / 48 darebbe 3, poi promosso a 3.0f al momento del return, perdendo la parte decimale (.125)."
  },
  {
    "id": "EX-05",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 2: Parsing con fscanf",
    "difficolta": "Intermedia",
    "domanda": "Nel ciclo di lettura di readFile, perché la stringa di formato è \"%10s %10s %d %d %d %c\" (con uno spazio prima di %c) e perché a.nome non ha l'operatore &?",
    "codice": "while (fscanf(fp, \"%10s %10s %d %d %d %c\",\n              a.nome, a.cognome, &a.eta, &a.ordini, &a.pezzi, &a.turno) == 6) {\n    inserisciOrdinato(&head, a);\n}",
    "opzioni": [
      "Lo spazio prima di %c fa ignorare gli spazi bianchi residui prima del carattere turno; a.nome non vuole & perché il nome di un array decade già a puntatore char *",
      "Lo spazio prima di %c serve a leggere una riga intera con fgets; a.nome non vuole & perché è un intero",
      "Lo spazio prima di %c obbliga fscanf a restituire 5 invece di 6; %10s legge esattamente 10 righe",
      "Senza & davanti a.nome il compilatore alloca automaticamente la memoria nello Heap"
    ],
    "corretta": 0,
    "spiegazione": "%c in scanf/fscanf non salta automaticamente gli spazi bianchi: senza lo spazio davanti leggerebbe lo spazio tra pezzi e turno invece di 'P' o 'M'. Inoltre a.nome è un array di char che decade a &a.nome[0], mentre %10s limita la lettura a 10 caratteri prevenendo overflow e == 6 verifica che tutte le colonne siano state lette."
  },
  {
    "id": "EX-06",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 2: Doppio Puntatore in inserisciOrdinato",
    "difficolta": "Intermedia",
    "domanda": "Perché le funzioni inserisciOrdinato(&head, a), getMax(&listaA) e inserisciInTesta(&listaB, nodo) ricevono tutte un doppio puntatore Nodo **head invece di Nodo *head?",
    "codice": "if (*head == NULL || a.eta < (*head)->data.eta) {\n    nuovo->next = *head;\n    *head = nuovo;\n    return;\n}",
    "opzioni": [
      "Perché in C il passaggio è per valore: per modificare il puntatore head nel chiamante (es. lista vuota o nuovo primo nodo) serve il suo indirizzo",
      "Perché i nodi sono allocati in una matrice bidimensionale sullo Stack",
      "Perché la struct Artigiano contiene due array di caratteri",
      "Perché senza doppio puntatore non è possibile chiamare free() alla fine"
    ],
    "corretta": 0,
    "spiegazione": "Passando Nodo *head per valore, la funzione riceverebbe una copia locale dell'indirizzo e ogni riassegnamento (head = nuovo) andrebbe perso al return. Con Nodo **head si passa l'indirizzo della variabile puntatore del chiamante, potendone aggiornare la testa."
  },
  {
    "id": "EX-07",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 2: Ordine dei Collegamenti",
    "difficolta": "Intermedia",
    "domanda": "In inserisciOrdinato, dopo aver trovato curr (il nodo precedente al punto di inserimento), cosa succederebbe se invertissimo le due istruzioni scrivendo prima curr->next = nuovo; e poi nuovo->next = curr->next;?",
    "codice": "/* Ordine corretto: */\nnuovo->next = curr->next;\ncurr->next = nuovo;",
    "opzioni": [
      "L'inserimento funzionerebbe ugualmente ma in ordine decrescente",
      "Si perderebbe il riferimento al resto della lista dopo curr e nuovo->next punterebbe a sé stesso creando un ciclo infinito",
      "Il compilatore bloccherebbe la compilazione segnalando un dangling pointer",
      "La funzione libererebbe automaticamente i nodi successivi"
    ],
    "corretta": 1,
    "spiegazione": "Se sovrascrivi subito curr->next con nuovo, perdi per sempre l'indirizzo del resto della lista (memory leak) e la riga successiva nuovo->next = curr->next farebbe puntare nuovo a sé stesso (loop infinito in stampa/scorrimento)."
  },
  {
    "id": "EX-08",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punti 3 e 4: getMax ed Estrazione senza Copie",
    "difficolta": "Avanzata",
    "domanda": "Come fa getMax(Nodo **head) a rispettare il vincolo di estrarre il nodo con media massima dalla lista A senza fare copie né deallocarlo?",
    "codice": "if (maxPrev == NULL) {\n    *head = maxNodo->next;\n} else {\n    maxPrev->next = maxNodo->next;\n}\nmaxNodo->next = NULL;\nreturn maxNodo;",
    "opzioni": [
      "Usa maxPrev per ricordare il nodo precedente a maxNodo, scollega maxNodo aggiornando *head (se maxPrev == NULL) o maxPrev->next, azzera maxNodo->next e lo restituisce",
      "Chiama malloc per clonare maxNodo, poi esegue free sul nodo originale in lista A",
      "Scambia i campi data di maxNodo con l'ultimo nodo e poi chiama realloc",
      "Ordina prima tutta la lista A per media decrescente usando qsort"
    ],
    "corretta": 0,
    "spiegazione": "Tenendo traccia di maxPrev (il nodo subito prima di maxNodo), getMax scavalca maxNodo collegando il precedente al successivo (o spostando *head se il massimo era in testa), imposta maxNodo->next = NULL e restituisce esattamente lo stesso blocco nello Heap."
  },
  {
    "id": "EX-09",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 4: Ordine di listaB con inserisciInTesta",
    "difficolta": "Intermedia",
    "domanda": "Estraendo da listaA i 3 artigiani con media più alta nell'ordine (1° Julia 3.12, 2° Alice 2.50, 3° Hannah 2.37) e inserendoli man mano IN TESTA a listaB, in che ordine appariranno in listaB?",
    "codice": "inserisciInTesta(&listaB, top1); /* Julia 3.12 */\nfor (int i = 0; i < 2; i++) {\n    Nodo *maxNodo = getMax(&listaA);\n    if (maxNodo != NULL) inserisciInTesta(&listaB, maxNodo);\n}",
    "opzioni": [
      "Julia (3.12), Alice (2.50), Hannah (2.37)",
      "Hannah (2.37), Alice (2.50), Julia (3.12) — perché ogni inserimento in testa spinge i precedenti in avanti (comportamento LIFO)",
      "Ordinati per età crescente come in listaA",
      "Solo Hannah (2.37), perché inserisciInTesta sovrascrive i nodi precedenti"
    ],
    "corretta": 1,
    "spiegazione": "Inserire in testa uno dopo l'altro produce l'inversione dell'ordine di inserimento (LIFO): prima entra Julia, poi Alice davanti a Julia, infine Hannah davanti ad Alice. Questo produce esattamente l'output di controllo atteso: Hannah, Alice, Julia."
  },
  {
    "id": "EX-10",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Punto 5: writeFile, %5.2f e IEEE 754",
    "difficolta": "Intermedia",
    "domanda": "In writeFile si stampa la media con %5.2f. Cosa fa questo specificatore sul valore 2.37 e perché per Julia Moore (150 / 48 = 3.125) viene stampato 3.12 anziché 3.13?",
    "codice": "fprintf(fp, \"%s %s %d %d %d %c %5.2f\\n\",\n        curr->data.nome, curr->data.cognome, curr->data.eta,\n        curr->data.ordini, curr->data.pezzi, curr->data.turno,\n        media(curr->data));",
    "opzioni": [
      "%5.2f occupa almeno 5 caratteri con 2 decimali (\" 2.37\" ha 1 spazio davanti); 3.125 viene arrotondato al pari più vicino (round half to even -> 3.12)",
      "%5.2f stampa 5 cifre intere e 2 decimali (\"00002.37\"); printf tronca sempre senza arrotondare",
      "%5.2f allinea il numero a sinistra; 3.125 diventa 3.12 per un bug di divisione intera",
      "%5.2f arrotonda sempre verso il basso come floor()"
    ],
    "corretta": 0,
    "spiegazione": "%5.2f riserva una larghezza minima di 5 caratteri (es. 2.37 è lungo 4 caratteri, quindi viene preceduto da uno spazio) e 2 cifre decimali. 150.0f / 48.0f è esattamente 3.125, che secondo lo standard IEEE 754 (round half to even) arrotonda al numero pari più vicino: 3.12."
  },
  {
    "id": "EX-11",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Pulizia Memoria: liberaLista",
    "difficolta": "Base",
    "domanda": "Nella funzione liberaLista(Nodo *head), perché è indispensabile salvare Nodo *tmp = head; e avanzare head = head->next; PRIMA di chiamare free(tmp)?",
    "codice": "void liberaLista(Nodo *head) {\n    while (head != NULL) {\n        Nodo *tmp = head;\n        head = head->next;\n        free(tmp);\n    }\n}",
    "opzioni": [
      "Perché leggere head->next dopo aver chiamato free(head) sarebbe un accesso a memoria già liberata (use-after-free / Undefined Behavior)",
      "Perché free() libera solo il campo Artigiano e lascia intatto il puntatore next",
      "Perché senza tmp il compilatore non permette di usare il ciclo while",
      "Perché free(head) svuota contemporaneamente anche listaB"
    ],
    "corretta": 0,
    "spiegazione": "Una volta chiamata free(), il blocco di memoria è restituito al sistema operativo e accedere a qualsiasi suo campo (come ->next) è Undefined Behavior. Salvare tmp e spostare head prima di free(tmp) è il pattern corretto per evitare sia use-after-free sia memory leak."
  },
  {
    "id": "EX-12",
    "modulo": "Modulo 5: Prove d'Esame e Casi Pratici",
    "lezione": "Compito Artigiani (25 Set 2026)",
    "sezione": "Vincoli di Traccia: Variabili Globali vs #define",
    "difficolta": "Base",
    "domanda": "La traccia impone esplicitamente 'È VIETATO usare variabili globali'. Perché dichiarare #define MAX_STR_LEN 11 fuori dal main è invece pienamente valido e consigliato?",
    "codice": "#define MAX_PARAM_LEN 15\n#define MAX_FILE_LEN 20\n#define MAX_STR_LEN 11",
    "opzioni": [
      "Perché #define definisce una costante simbolica sostituita testualmente dal preprocessore: non alloca alcuna variabile modificabile nei segmenti Data/BSS",
      "Perché #define alloca la costante dentro lo Stack Frame del main",
      "Perché il divieto di variabili globali riguarda solo le variabili di tipo float",
      "Perché #define viene eseguito solo dal linker a fine compilazione"
    ],
    "corretta": 0,
    "spiegazione": "Le macro #define sono direttive del preprocessore (Fase 1) che sostituiscono il testo prima della compilazione: non creano alcuna locazione di memoria globale mutabile e rispettano perfettamente il divieto di variabili globali."
  },
  {
    "id": "ADD-01",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Warning e Standard C11",
    "difficolta": "Base",
    "domanda": "Cosa fa il flag -Wextra abbinato a -Wall durante la compilazione con GCC o Clang?",
    "codice": "gcc -Wall -Wextra -std=c11 main.c -o main",
    "opzioni": [
      "Trasforma automaticamente ogni file C in un eseguibile Windows",
      "Attiva controlli e avvisi supplementari (come variabili o parametri inutilizzati e confronti tra signed e unsigned)",
      "Disabilita completamente la fase di linking",
      "Inserisce automaticamente i simboli di debug per lldb"
    ],
    "corretta": 1,
    "spiegazione": "-Wextra attiva un insieme aggiuntivo di diagnostiche non incluse in -Wall, aiutando a intercettare bug sottili come parametri inutilizzati o confronti signed/unsigned."
  },
  {
    "id": "ADD-02",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Debugger lldb: stampa di espressioni",
    "difficolta": "Intermedia",
    "domanda": "In lldb, quale comando permette di valutare e stampare al volo il risultato di una specifica espressione C (ad esempio arr[i] oppure *ptr)?",
    "codice": "",
    "opzioni": [
      "print (abbreviato p) seguito dall'espressione C",
      "run (abbreviato r) seguito dall'espressione C",
      "list (abbreviato l) seguito dall'espressione C",
      "quit (abbreviato q) seguito dall'espressione C"
    ],
    "corretta": 0,
    "spiegazione": "In lldb, print (p) valuta un'espressione nel contesto dello stack frame corrente e ne mostra tipo e valore."
  },
  {
    "id": "ADD-03",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Setup & Debugger",
    "sezione": "Terminale Unix: gestione directory e permessi",
    "difficolta": "Base",
    "domanda": "Dopo aver compilato un programma creando l'eseguibile app nella cartella corrente su Unix/macOS, perché bisogna scrivere ./app e non semplicemente app?",
    "codice": "",
    "opzioni": [
      "Perché ./ indica alla shell di eseguire il file presente nella directory corrente, che per sicurezza non è inclusa nel PATH di sistema",
      "Perché app senza ./ viene interpretato come comando per eliminare il file",
      "Perché GCC salva sempre gli eseguibili in una cartella nascosta chiamata '.'",
      "Perché ./ attiva automaticamente la modalità debugger"
    ],
    "corretta": 0,
    "spiegazione": "La shell cerca i comandi solo nelle directory elencate nella variabile PATH. Per sicurezza '.' non è nel PATH, quindi serve specificare il percorso relativo ./app."
  },
  {
    "id": "ADD-04",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Laboratorio 1",
    "sezione": "Espressioni aritmetiche e resto",
    "difficolta": "Base",
    "domanda": "Nel calcolo di ore, minuti e secondi a partire da secondi totali tot = 3665, quale espressione ricava esattamente il numero di minuti residui (1)?",
    "codice": "int tot = 3665;\nint ore = tot / 3600;\nint min = /* ? */;\nint sec = tot % 60;",
    "opzioni": [
      "tot % 60",
      "(tot % 3600) / 60",
      "tot / 60",
      "(tot / 3600) % 60"
    ],
    "corretta": 1,
    "spiegazione": "tot % 3600 isola i secondi che avanzano dopo le ore intere (65), e dividendo per 60 in divisione intera si ottiene 1 minuto."
  },
  {
    "id": "ADD-05",
    "modulo": "Modulo 1: La Macchina, i Dati e la Logica",
    "lezione": "Laboratorio 1",
    "sezione": "Validazione espressioni e formattazione",
    "difficolta": "Intermedia",
    "domanda": "Cosa stampa il seguente frammento ispirato al calcolo di uno scontrino fiscale?",
    "codice": "int qta = 3;\ndouble prezzo = 1.50;\ndouble sub = qta * prezzo;\ndouble sconto = (sub >= 4.0) ? sub * 0.10 : 0.0;\nprintf(\"%.2f\\n\", sub - sconto);",
    "opzioni": [
      "4.50",
      "4.05",
      "0.45",
      "4.00"
    ],
    "corretta": 1,
    "spiegazione": "sub vale 4.50, che è >= 4.0, quindi sconto vale 0.45. La differenza sub - sconto è 4.05."
  },
  {
    "id": "ADD-06",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 2",
    "sezione": "Controllo di flusso e cicli di simulazione",
    "difficolta": "Base",
    "domanda": "In un ciclo while che aggiorna lo stato di una sonda fino a quando la quota è positiva (quota > 0) o il carburante è finito (carb > 0), quale condizione mantiene attivo il ciclo correttamente?",
    "codice": "",
    "opzioni": [
      "while (quota > 0 && carb > 0)",
      "while (quota > 0 || carb > 0)",
      "while (quota <= 0 && carb <= 0)",
      "while (!(quota > 0 && carb > 0))"
    ],
    "corretta": 0,
    "spiegazione": "La simulazione prosegue solo finché entrambe le condizioni sono vere: quota ancora positiva AND carburante residuo > 0."
  },
  {
    "id": "ADD-07",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 2",
    "sezione": "Estrazione delle cifre di un intero",
    "difficolta": "Intermedia",
    "domanda": "Per calcolare la somma delle cifre decimali di un intero positivo n (come nei numeri di Harshad del Lab 2), quale coppia di operazioni dentro un while (n > 0) è corretta?",
    "codice": "int somma = 0;\nwhile (n > 0) {\n    /* istruzione 1 */\n    /* istruzione 2 */\n}",
    "opzioni": [
      "somma += n / 10; n = n % 10;",
      "somma += n % 10; n /= 10;",
      "somma *= n % 10; n -= 10;",
      "somma += n % 2; n /= 2;"
    ],
    "corretta": 1,
    "spiegazione": "n % 10 estrae l'ultima cifra decimale e n /= 10 rimuove l'ultima cifra troncando verso zero."
  },
  {
    "id": "ADD-08",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 2",
    "sezione": "Verifica di un numero di Harshad",
    "difficolta": "Base",
    "domanda": "Un intero positivo originale è detto di Harshad se è divisibile per la somma s delle sue cifre. Quale controllo in C evita anche il rischio di divisione per zero?",
    "codice": "",
    "opzioni": [
      "if (s != 0 && originale % s == 0)",
      "if (originale % s == 0 || s != 0)",
      "if (originale / s == 0)",
      "if (s == 0 && originale % s == 0)"
    ],
    "corretta": 0,
    "spiegazione": "Grazie alla short-circuit evaluation di &&, se s == 0 il resto originale % s non viene valutato, prevenendo un crash."
  },
  {
    "id": "ADD-09",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 2",
    "sezione": "Salvataggio del valore originale prima del ciclo",
    "difficolta": "Base",
    "domanda": "Perché quando si calcola la somma delle cifre di un numero n modificandolo con n /= 10 occorre copiarlo prima in int temp = n;?",
    "codice": "",
    "opzioni": [
      "Perché al termine del ciclo while (n > 0) la variabile n varrà 0 e avremo perso il valore originale necessario per i controlli successivi",
      "Perché il compilatore C vieta di dividere direttamente un parametro di funzione",
      "Perché temp viene allocata automaticamente nello Heap",
      "Perché n /= 10 funziona solo su variabili chiamate temp"
    ],
    "corretta": 0,
    "spiegazione": "Il ciclo di scomposizione distrugge il valore iniziale riducendolo a 0: conservarne una copia permette di usarlo poi (es. per il modulo finale)."
  },
  {
    "id": "ADD-10",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 3",
    "sezione": "Frequenze su array di caratteri (DNA)",
    "difficolta": "Intermedia",
    "domanda": "Nell'analisi di una sequenza di DNA contenente basi 'A', 'C', 'G', 'T', quale struttura dati consente di contare in una sola passata O(N) le occorrenze di ciascuna base?",
    "codice": "",
    "opzioni": [
      "Un array di 4 interi azzerato (int freq[4] = {0};) incrementato tramite switch sulla base corrente",
      "Quattro file di testo distinti riscritti ad ogni carattere",
      "Una matrice 3D allocata nello Stack",
      "Una variabile char condivisa tra tutte le basi"
    ],
    "corretta": 0,
    "spiegazione": "Un array freq[4] = {0} (o 4 contatori scalari) permette di accumulare tutte le frequenze in un'unica scansione lineare dell'array."
  },
  {
    "id": "ADD-11",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 3",
    "sezione": "Confronto tra due sequenze di pari lunghezza",
    "difficolta": "Base",
    "domanda": "Come si calcola correttamente la distanza di Hamming (numero di posizioni in cui due array di pari lunghezza n differiscono)?",
    "codice": "int dist = 0;\nfor (int i = 0; i < n; i++) {\n    if (a[i] != b[i]) dist++;\n}",
    "opzioni": [
      "Confrontando a[i] != b[i] nello stesso indice i per i da 0 a n - 1 e incrementando dist",
      "Confrontando a == b fuori dal ciclo",
      "Usando un doppio ciclo annidato che confronta ogni elemento di a con ogni elemento di b",
      "Sottraendo sizeof(a) - sizeof(b)"
    ],
    "corretta": 0,
    "spiegazione": "La distanza di Hamming confronta elementi nella stessa posizione i; basta quindi un singolo ciclo for da 0 a n - 1."
  },
  {
    "id": "ADD-12",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 3",
    "sezione": "Simulazione Traffico LAN e percentuali",
    "difficolta": "Base",
    "domanda": "In una simulazione di traffico LAN su N pacchetti dove persi conta i pacchetti scartati, come si stampa correttamente la percentuale con 2 decimali?",
    "codice": "",
    "opzioni": [
      "printf(\"%.2f%%\\n\", (persi / N) * 100);",
      "printf(\"%.2f%%\\n\", 100.0 * persi / N);",
      "printf(\"%.2f%\\n\", persi * 100 / N);",
      "printf(\"%d%%\\n\", (double)persi / N);"
    ],
    "corretta": 1,
    "spiegazione": "Moltiplicare per 100.0 forza la divisione in virgola mobile, e %% stampa il simbolo percentuale letterale in printf."
  },
  {
    "id": "ADD-13",
    "modulo": "Modulo 2: Funzioni, Cicli Avanzati, Array e Ricerca",
    "lezione": "Laboratorio 3",
    "sezione": "Generazione casuale vincolata",
    "difficolta": "Intermedia",
    "domanda": "Se vuoi generare un valore pseudo-casuale intero compreso nell'intervallo chiuso [10, 25], quale espressione è corretta (dopo srand(time(NULL)))?",
    "codice": "",
    "opzioni": [
      "10 + rand() % 15",
      "10 + rand() % 16",
      "rand() % 25 + 10",
      "10 + rand() % 25"
    ],
    "corretta": 1,
    "spiegazione": "La formula per [min, max] inclusi è min + rand() % (max - min + 1). Qui 25 - 10 + 1 = 16, quindi 10 + rand() % 16 produce valori da 10 a 25."
  },
  {
    "id": "ADD-14",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 4",
    "sezione": "Indice di scrittura nella compressione in-place",
    "difficolta": "Intermedia",
    "domanda": "Nella rimozione dei duplicati o compressione in-place di un array ordinato usando due indici (r lettura, w scrittura), cosa rappresenta w al termine del ciclo?",
    "codice": "int w = 1;\nfor (int r = 1; r < n; r++) {\n    if (a[r] != a[w - 1]) a[w++] = a[r];\n}",
    "opzioni": [
      "Il numero di elementi duplicati rimossi",
      "La nuova lunghezza logica dell'array compresso (elementi unici in a[0..w-1])",
      "La capacità fisica allocata in byte",
      "L'indice del valore massimo dell'array"
    ],
    "corretta": 1,
    "spiegazione": "Ogni volta che viene trovato un nuovo valore distinto lo si copia in a[w] e si incrementa w; alla fine w è esattamente il numero di elementi unici."
  },
  {
    "id": "ADD-15",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 4",
    "sezione": "Segmenti stabili tramite puntatori",
    "difficolta": "Avanzata",
    "domanda": "Se una funzione riceve un segmento di array tramite due puntatori const int *inizio e const int *fine (uno oltre l'ultimo elemento), quanti elementi contiene il segmento?",
    "codice": "",
    "opzioni": [
      "(int)(fine - inizio)",
      "(int)(fine + inizio)",
      "sizeof(fine) - sizeof(inizio)",
      "(int)(*fine - *inizio)"
    ],
    "corretta": 0,
    "spiegazione": "Nell'aritmetica dei puntatori, la sottrazione tra due puntatori dello stesso array restituisce direttamente il numero di elementi (non di byte!) che li separano."
  },
  {
    "id": "ADD-16",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 4",
    "sezione": "Aritmetica di verifica dell'intervallo",
    "difficolta": "Base",
    "domanda": "Con un puntatore di scansione p inizializzato a inizio e un limite esclusivo fine, qual è la condizione corretta del ciclo per visitare tutti gli elementi del segmento?",
    "codice": "",
    "opzioni": [
      "for (const int *p = inizio; p < fine; p++)",
      "for (const int *p = inizio; p <= fine; p++)",
      "for (const int *p = inizio; *p < *fine; p++)",
      "for (const int *p = inizio; p != NULL; p++)"
    ],
    "corretta": 0,
    "spiegazione": "Se fine punta un elemento oltre l'ultimo valido, la condizione stretta p < fine visita tutti e soli gli elementi validi senza andare out-of-bounds."
  },
  {
    "id": "ADD-17",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Lezione 9",
    "sezione": "Efficienza di strlen nei cicli",
    "difficolta": "Intermedia",
    "domanda": "Perché scrivere for (size_t i = 0; i < strlen(s); i++) è sconsigliato rispetto a salvare prima size_t len = strlen(s);?",
    "codice": "",
    "opzioni": [
      "Perché strlen(s) modifica la stringa ad ogni chiamata",
      "Perché strlen(s) scorre tutta la stringa in O(N) ad ogni iterazione, degradando il ciclo da O(N) a O(N^2) se non ottimizzato dal compilatore",
      "Perché strlen non può essere usata con variabili di tipo size_t",
      "Perché strlen restituisce il valore in bit invece che in byte"
    ],
    "corretta": 1,
    "spiegazione": "Calcolare strlen una sola volta prima del ciclo (o controllare s[i] != '\\0') evita scansioni ripetute dell'intera stringa."
  },
  {
    "id": "ADD-18",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Lezione 9",
    "sezione": "Linearizzazione Row-Major Order",
    "difficolta": "Intermedia",
    "domanda": "Data la matrice int M[4][5]; memorizzata in Row-Major Order, quale formula calcola l'offset lineare in elementi dell'elemento M[2][3]?",
    "codice": "",
    "opzioni": [
      "2 * 4 + 3 = 11",
      "2 * 5 + 3 = 13",
      "3 * 5 + 2 = 17",
      "2 + 3 = 5"
    ],
    "corretta": 1,
    "spiegazione": "In Row-Major Order si moltiplica l'indice di riga per il numero di COLONNE e si somma l'indice di colonna: i * C + j = 2 * 5 + 3 = 13."
  },
  {
    "id": "ADD-19",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 5",
    "sezione": "Cifrario XOR byte-a-byte",
    "difficolta": "Intermedia",
    "domanda": "Quale proprietà dell'operatore bitwise XOR (^) lo rende comodo per cifrare e decifrare un byte con la stessa chiave k?",
    "codice": "unsigned char cifrato = c ^ k;\nunsigned char decifrato = cifrato ^ k;",
    "opzioni": [
      "Applicare due volte XOR con la stessa chiave k restituisce esattamente il byte originale: (c ^ k) ^ k == c",
      "XOR trasforma sempre ogni carattere minuscolo in maiuscolo",
      "XOR azzera automaticamente il terminatore di stringa '\\0'",
      "XOR funziona solo su numeri floating-point"
    ],
    "corretta": 0,
    "spiegazione": "Poiché k ^ k == 0 e c ^ 0 == c, lo XOR è involutivo: applicarlo una seconda volta con la stessa chiave ripristina il dato originale."
  },
  {
    "id": "ADD-20",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 5",
    "sezione": "Cifrario di Cesare con modulo 26",
    "difficolta": "Base",
    "domanda": "Per ruotare in avanti di shift posizioni una lettera minuscola c in ['a'..'z'] restando nell'alfabeto inglese, quale formula è corretta?",
    "codice": "",
    "opzioni": [
      "((c - 'a' + shift) % 26) + 'a'",
      "(c + shift) % 26",
      "((c + 'a' + shift) % 26) - 'a'",
      "c + (shift % 26)"
    ],
    "corretta": 0,
    "spiegazione": "Sottraendo 'a' si mappa la lettera in 0..25, si applica il modulo 26 per il wrap-around circolare, poi si risomma 'a'."
  },
  {
    "id": "ADD-21",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 5",
    "sezione": "Rimozione newline dopo fgets",
    "difficolta": "Base",
    "domanda": "Dopo aver letto una password con fgets(pwd, sizeof(pwd), stdin), quale riga rimuove in sicurezza l'eventuale '\\n' finale?",
    "codice": "",
    "opzioni": [
      "pwd[strcspn(pwd, \"\\n\")] = '\\0';",
      "pwd[strlen(pwd)] = '\\n';",
      "strcpy(pwd, \"\\n\");",
      "pwd = NULL;"
    ],
    "corretta": 0,
    "spiegazione": "strcspn(pwd, \"\\n\") restituisce l'indice del primo '\\n' oppure la lunghezza della stringa se non presente; scrivere '\\0' in quella posizione è sempre sicuro."
  },
  {
    "id": "ADD-22",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Lezione 11",
    "sezione": "Argomenti CLI e conversione sicura",
    "difficolta": "Intermedia",
    "domanda": "Perché in un programma CLI è preferibile convertire argv[1] con strtol(argv[1], &end, 10) anziché atoi(argv[1])?",
    "codice": "",
    "opzioni": [
      "Perché strtol permette di verificare errori di formato e caratteri extra tramite endptr (e overflow tramite errno), mentre atoi ritorna silenziosamente 0 su input invalido",
      "Perché atoi funziona solo su stringhe più lunghe di 100 caratteri",
      "Perché strtol modifica argv[0] automaticamente",
      "Perché atoi non è presente nello standard C"
    ],
    "corretta": 0,
    "spiegazione": "Con strtol si controlla se end == argv[1] (nessuna cifra letta) o *end != '\\0' (testo residuo invalido), impossibile con atoi."
  },
  {
    "id": "ADD-23",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Lezione 11",
    "sezione": "Modalità di apertura file",
    "difficolta": "Base",
    "domanda": "Quale modalità di fopen permette di aggiungere nuove righe alla fine di un file di log esistente senza cancellarne il contenuto precedente?",
    "codice": "",
    "opzioni": [
      "\"w\"",
      "\"a\"",
      "\"r\"",
      "\"wb\""
    ],
    "corretta": 1,
    "spiegazione": "La modalità \"a\" (append) posiziona il cursore in fondo al file preservando tutto ciò che già contiene; \"w\" invece lo tronca a zero byte."
  },
  {
    "id": "ADD-24",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Lezione 11",
    "sezione": "Chiamate successive a strtok",
    "difficolta": "Base",
    "domanda": "Dopo la prima chiamata char *tok = strtok(riga, \",\");, cosa va passato come primo argomento nelle chiamate successive dentro il ciclo while?",
    "codice": "",
    "opzioni": [
      "NULL",
      "riga",
      "\"\\0\"",
      "tok + 1"
    ],
    "corretta": 0,
    "spiegazione": "Passando NULL, strtok riprende a tokenizzare la stessa stringa a partire dalla posizione salvata internamente."
  },
  {
    "id": "ADD-25",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 6",
    "sezione": "Aggiornamento di un record binario",
    "difficolta": "Intermedia",
    "domanda": "Dopo aver letto un record binario con fread(&rec, sizeof(Record), 1, fp) in modalità \"r+b\", cosa occorre fare prima di riscrivere lo stesso record modificato?",
    "codice": "",
    "opzioni": [
      "Riposizionare il cursore indietro di sizeof(Record) byte con fseek(fp, -(long)sizeof(Record), SEEK_CUR) (o all'offset esatto con SEEK_SET)",
      "Chiudere il file e riaprirlo in modalità \"w\"",
      "Chiamare direttamente fwrite senza riposizionare il cursore",
      "Azzerare il puntatore fp = NULL"
    ],
    "corretta": 0,
    "spiegazione": "fread fa avanzare automaticamente il cursore di un intero record: senza fseek indietro, fwrite sovrascriverebbe il record successivo."
  },
  {
    "id": "ADD-26",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 6",
    "sezione": "Calcolo del numero di record in un file binario",
    "difficolta": "Base",
    "domanda": "Dato un file binario contenente solo record di tipo Esame, come si ottiene il numero totale di record presenti?",
    "codice": "fseek(fp, 0L, SEEK_END);\nlong bytes = ftell(fp);\n/* numero record = ? */",
    "opzioni": [
      "bytes / (long)sizeof(Esame)",
      "bytes * (long)sizeof(Esame)",
      "bytes + (long)sizeof(Esame)",
      "ftell(fp) % 10"
    ],
    "corretta": 0,
    "spiegazione": "ftell a SEEK_END fornisce la dimensione totale in byte; dividendola per sizeof(Esame) si ottiene il numero esatto di record."
  },
  {
    "id": "ADD-27",
    "modulo": "Modulo 3: Puntatori, Stringhe, Matrici e Ordinamento",
    "lezione": "Laboratorio 6",
    "sezione": "Controllo errori su file di log",
    "difficolta": "Base",
    "domanda": "Se un analizzatore di log incontra un'opzione CLI non riconosciuta, su quale flusso deve stampare il messaggio d'errore e cosa deve restituire dal main?",
    "codice": "",
    "opzioni": [
      "Stampare su stderr con fprintf(stderr, ...) e restituire un codice diverso da 0 (es. EXIT_FAILURE)",
      "Stampare su stdout con printf e restituire 0",
      "Scrivere nel file di input e chiamare fclose(NULL)",
      "Ignorare l'errore silenziosamente"
    ],
    "corretta": 0,
    "spiegazione": "Per convenzione POSIX gli errori vanno sempre su stderr (non catturato dal redirect >) e il processo termina con exit status != 0."
  },
  {
    "id": "ADD-28",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 7",
    "sezione": "Verifica di malloc e calloc",
    "difficolta": "Base",
    "domanda": "Quale controllo difensivo va scritto immediatamente dopo aver allocato un array dinamico di record con malloc o calloc?",
    "codice": "Articolo *inv = calloc(n, sizeof(Articolo));",
    "opzioni": [
      "if (inv == NULL) { fprintf(stderr, \"Errore memoria\\n\"); exit(EXIT_FAILURE); }",
      "if (inv == 0) { free(inv); return 0; }",
      "if (sizeof(inv) == 0) { return; }",
      "Non serve alcun controllo perché calloc non fallisce mai"
    ],
    "corretta": 0,
    "spiegazione": "Se la memoria Heap non è sufficiente, malloc e calloc restituiscono NULL; dereferenziare NULL causerebbe un Segmentation Fault."
  },
  {
    "id": "ADD-29",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 7",
    "sezione": "Ridimensionamento sicuro con realloc",
    "difficolta": "Intermedia",
    "domanda": "Quando si espande l'inventario dinamico con realloc, perché conviene scrivere Articolo *tmp = realloc(inv, nuova_dim); invece di inv = realloc(inv, nuova_dim);?",
    "codice": "",
    "opzioni": [
      "Perché se realloc fallisce restituisce NULL lasciando intatto il vecchio blocco; sovrascrivere inv causerebbe un memory leak perdendo il riferimento ai dati esistenti",
      "Perché realloc non accetta lo stesso puntatore a sinistra e a destra dell'uguale",
      "Perché tmp viene allocata automaticamente nello Stack",
      "Perché realloc cancella sempre tutti gli elementi esistenti"
    ],
    "corretta": 0,
    "spiegazione": "Usare un puntatore temporaneo tmp garantisce che in caso di errore (tmp == NULL) il vecchio blocco inv resti accessibile e possa essere gestito o liberato."
  },
  {
    "id": "ADD-30",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 7",
    "sezione": "Differenza tra malloc e calloc",
    "difficolta": "Base",
    "domanda": "Qual è la differenza pratica principale tra malloc(n * sizeof(int)) e calloc(n, sizeof(int))?",
    "codice": "",
    "opzioni": [
      "malloc lascia la memoria non inizializzata (garbage), mentre calloc azzera tutti i byte allocati",
      "calloc alloca sullo Stack mentre malloc alloca sullo Heap",
      "malloc può allocare solo struct, calloc solo array di interi",
      "calloc non richiede di chiamare free()"
    ],
    "corretta": 0,
    "spiegazione": "Entrambe allocano sullo Heap e richiedono free(), ma calloc prende due parametri e inizializza ogni byte a 0."
  },
  {
    "id": "ADD-31",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 8",
    "sezione": "Operazione POP su pila dinamica",
    "difficolta": "Intermedia",
    "domanda": "In una pila dinamica implementata come lista semplicemente concatenata, quale complessità temporale hanno le operazioni PUSH, POP e TOP eseguite in testa?",
    "codice": "",
    "opzioni": [
      "Tutte e tre hanno complessità O(1) costante",
      "PUSH è O(1) ma POP è O(N)",
      "Tutte e tre sono O(N) perché bisogna scorrere la lista",
      "TOP è O(log N) mentre PUSH e POP sono O(1)"
    ],
    "corretta": 0,
    "spiegazione": "Far coincidere la cima della pila con la testa della lista consente di inserire, rimuovere e leggere il nodo superiore in tempo costante O(1)."
  },
  {
    "id": "ADD-32",
    "modulo": "Modulo 4: File Binari, Ricorsione, Heap e Strutture Dati",
    "lezione": "Laboratorio 8",
    "sezione": "Controllo coda o pila vuota prima di POP/TOP",
    "difficolta": "Base",
    "domanda": "Cosa bisogna verificare sempre prima di eseguire una POP o leggere il valore TOP su una pila dinamica implementata con Nodo *cima?",
    "codice": "",
    "opzioni": [
      "Che cima != NULL (pila non vuota), per evitare di dereferenziare NULL causando Segmentation Fault",
      "Che sizeof(cima) == 8",
      "Che il valore in cima sia diverso da 0",
      "Che la pila contenga almeno 2 elementi"
    ],
    "corretta": 0,
    "spiegazione": "Su una pila vuota cima vale NULL: accedere a cima->dato o cima->prossimo senza prima controllare cima != NULL provoca crash immediato."
  }
];
