/*
 * Archivio Esercizi, Schemi e Prove d'Esame (C99 / C11)
 * Per aggiungere un nuovo esercizio in modo permanente: aggiungi un nuovo oggetto
 * all'array window.EXERCISES_DATA seguendo la struttura qui sotto.
 */
window.EXERCISES_DATA = [
  {
    id: 'artigiani',
    badge: 'Compito d\'Esame · 25 Settembre 2026',
    shortLabel: 'Artigiani (25 Set)',
    title: 'Compito di Programmazione 1 e Laboratorio F-N (artigiani.c)',
    subtitle: 'Traccia completa (27 punti), spiegazione passo dopo passo dei 5 punti, codice sorgente C11 commentato, dizionario dei comandi e output di controllo atteso.',
    metaTag: 'C11 · Vietate variabili globali',
    quizLesson: 'Compito Artigiani (25 Set 2026)',
    quizLabel: 'Esercitati con i 12 Quiz su Artigiani →',
    compileCmd: 'gcc -Wall -Wextra -std=c11 artigiani.c -o artigiani\n./artigiani input myout   # su Windows: .\\artigiani.exe input myout',
    overviewRows: [
      { punto: 'Punto 1', punti: '4 pt', fn: 'getParams(argc, argv)', obj: 'Leggere 2 nomi file da riga di comando (max 15 caratteri, senza estensione), aggiungere .txt, verificare che il file di input esista e restituirli in uno struct.' },
      { punto: 'Punto 2', punti: '8 pt', fn: 'readFile(nomeFile)\nmedia(artigiano)', obj: 'Leggere ogni riga del file di input (nome cognome eta ordini pezzi turno), inserirla in una lista concatenata A ordinata per età crescente e stampare la lista con le medie.' },
      { punto: 'Punto 3', punti: '4 pt', fn: 'getMax(&listaA)', obj: 'Trovare l\'artigiano con la media pezzi / ordini più alta in A, estrarlo e stamparlo con la sua media.' },
      { punto: 'Punto 4', punti: '7 pt', fn: 'getMax(&listaA)\ninserisciInTesta(&listaB, nodo)', obj: 'Creare la lista vuota B e spostare da A a B i 3 artigiani con media più alta senza creare copie, inserendoli in testa a B. Stampare A e B.' },
      { punto: 'Punto 5', punti: '4 pt', fn: 'writeFile(output, listaB)', obj: 'Salvare la lista B sul file di output nello stesso formato di input, aggiungendo la media formattata su 5 caratteri con 2 decimali (%5.2f).' }
    ],
    steps: [
      { title: 'Step 0 · Librerie, Costanti e Struct', body: 'Usiamo #define (non sono variabili globali): MAX_STR_LEN = 11 (10 caratteri + \'\\0\') e MAX_FILE_LEN = 20 (15 + ".txt" + \'\\0\'). Definiamo Params, Artigiano e Nodo.' },
      { title: 'Step 1 · getParams(argc, argv)', body: 'argc == 3 (programma + 2 nomi). Controlla lunghezza 1..15, costruisce i nomi in sicurezza con snprintf, verifica con fopen(p.input, "r") e su errore stampa su stderr ed esce con exit(EXIT_FAILURE).' },
      { title: 'Step 2 · media, inserisciOrdinato e readFile', body: 'In media cast esplicito (float)a.pezzi / (float)a.ordini (e guardia ordini == 0). In readFile si usa fscanf(fp, "%10s %10s %d %d %d %c", ...) == 6 (lo spazio prima di %c salta gli spazi bianchi). In inserisciOrdinato(&head, a) prima nuovo->next = curr->next;, poi curr->next = nuovo;.' },
      { title: 'Step 3 & 4 · getMax e Spostamento in B', body: 'getMax(&listaA) usa maxPrev per scollegare il nodo massimo senza malloc né free (impostando maxNodo->next = NULL). Inserendo i 3 estratti (Julia 3.12, Alice 2.50, Hannah 2.37) in testa a listaB, l\'ordine finale in B risulta invertito (Hannah, Alice, Julia).' },
      { title: 'Step 5 · writeFile e Pulizia Memoria', body: 'writeFile apre in "w" e stampa ogni record con %5.2f (es. 2.37 diventa " 2.37"; 3.125 in IEEE 754 arrotonda al pari più vicino 3.12). Infine liberaLista dealloca tutti i nodi di A e B.' }
    ],
    codeFilename: 'artigiani.c',
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_PARAM_LEN 15
#define MAX_FILE_LEN 20   /* 15 caratteri + ".txt" (4) + '\\0' (1) */
#define MAX_STR_LEN 11    /* 10 caratteri + '\\0' (1) */

typedef struct {
    char input[MAX_FILE_LEN];
    char output[MAX_FILE_LEN];
} Params;

typedef struct {
    char nome[MAX_STR_LEN];
    char cognome[MAX_STR_LEN];
    int eta;
    int ordini;
    int pezzi;
    char turno;
} Artigiano;

typedef struct Nodo {
    Artigiano data;
    struct Nodo *next;
} Nodo;

Params getParams(int argc, char *argv[]);
float media(Artigiano a);
void inserisciOrdinato(Nodo **head, Artigiano a);
void inserisciInTesta(Nodo **head, Nodo *nodo);
Nodo *readFile(const char *nomeFile);
Nodo *getMax(Nodo **head);
void writeFile(const char *nomeFile, Nodo *head);
void stampaArtigiano(Artigiano a);
void stampaLista(Nodo *head);
void liberaLista(Nodo *head);

int main(int argc, char *argv[]) {
    Params params = getParams(argc, argv);                  /* PUNTO 1 */
    printf("=======PUNTO 1=======\\n");
    printf("input = %s, output = %s\\n\\n", params.input, params.output);

    Nodo *listaA = readFile(params.input);                  /* PUNTO 2 */
    printf("=======PUNTO 2=======\\n");
    stampaLista(listaA);
    printf("\\n");

    printf("=======PUNTO 3=======\\n");                 /* PUNTO 3 */
    Nodo *top1 = getMax(&listaA);
    if (top1 != NULL) {
        stampaArtigiano(top1->data);
    } else {
        printf("La lista A e' vuota.\\n");
    }
    printf("\\n");

    Nodo *listaB = NULL;                                    /* PUNTO 4 */
    if (top1 != NULL) {
        inserisciInTesta(&listaB, top1);
    }
    for (int i = 0; i < 2; i++) {
        Nodo *maxNodo = getMax(&listaA);
        if (maxNodo != NULL) {
            inserisciInTesta(&listaB, maxNodo);
        }
    }

    printf("=======PUNTO 4=======\\n");
    printf("Lista A:\\n");
    stampaLista(listaA);
    printf("Lista B:\\n");
    stampaLista(listaB);

    writeFile(params.output, listaB);                       /* PUNTO 5 */

    liberaLista(listaA);
    liberaLista(listaB);
    return EXIT_SUCCESS;
}

Params getParams(int argc, char *argv[]) {
    if (argc != 3) {
        fprintf(stderr, "Errore: uso corretto -> %s <nome_input> <nome_output>\\n", argv[0]);
        exit(EXIT_FAILURE);
    }
    if (strlen(argv[1]) == 0 || strlen(argv[1]) > MAX_PARAM_LEN ||
        strlen(argv[2]) == 0 || strlen(argv[2]) > MAX_PARAM_LEN) {
        fprintf(stderr, "Errore: i nomi dei file devono avere tra 1 e %d caratteri.\\n", MAX_PARAM_LEN);
        exit(EXIT_FAILURE);
    }
    Params p;
    snprintf(p.input, MAX_FILE_LEN, "%s.txt", argv[1]);
    snprintf(p.output, MAX_FILE_LEN, "%s.txt", argv[2]);

    FILE *test = fopen(p.input, "r");
    if (test == NULL) {
        fprintf(stderr, "Errore: impossibile aprire il file di input '%s'.\\n", p.input);
        exit(EXIT_FAILURE);
    }
    fclose(test);
    return p;
}

float media(Artigiano a) {
    if (a.ordini == 0) {
        return 0.0f;
    }
    return (float)a.pezzi / (float)a.ordini;
}

void inserisciOrdinato(Nodo **head, Artigiano a) {
    Nodo *nuovo = (Nodo *)malloc(sizeof(Nodo));
    if (nuovo == NULL) {
        fprintf(stderr, "Errore: allocazione di memoria fallita.\\n");
        exit(EXIT_FAILURE);
    }
    nuovo->data = a;
    nuovo->next = NULL;

    if (*head == NULL || a.eta < (*head)->data.eta) {
        nuovo->next = *head;
        *head = nuovo;
        return;
    }

    Nodo *curr = *head;
    while (curr->next != NULL && curr->next->data.eta <= a.eta) {
        curr = curr->next;
    }
    nuovo->next = curr->next;
    curr->next = nuovo;
}

void inserisciInTesta(Nodo **head, Nodo *nodo) {
    if (nodo == NULL) {
        return;
    }
    nodo->next = *head;
    *head = nodo;
}

Nodo *readFile(const char *nomeFile) {
    FILE *fp = fopen(nomeFile, "r");
    if (fp == NULL) {
        fprintf(stderr, "Errore: impossibile aprire '%s' in lettura.\\n", nomeFile);
        exit(EXIT_FAILURE);
    }
    Nodo *head = NULL;
    Artigiano a;
    while (fscanf(fp, "%10s %10s %d %d %d %c",
                  a.nome, a.cognome, &a.eta, &a.ordini, &a.pezzi, &a.turno) == 6) {
        inserisciOrdinato(&head, a);
    }
    fclose(fp);
    return head;
}

Nodo *getMax(Nodo **head) {
    if (head == NULL || *head == NULL) {
        return NULL;
    }
    Nodo *curr = *head, *prev = NULL;
    Nodo *maxNodo = *head, *maxPrev = NULL;
    float maxMedia = media((*head)->data);

    while (curr != NULL) {
        float m = media(curr->data);
        if (m > maxMedia) {
            maxMedia = m;
            maxNodo = curr;
            maxPrev = prev;
        }
        prev = curr;
        curr = curr->next;
    }

    if (maxPrev == NULL) {
        *head = maxNodo->next;
    } else {
        maxPrev->next = maxNodo->next;
    }
    maxNodo->next = NULL;
    return maxNodo;
}

void writeFile(const char *nomeFile, Nodo *head) {
    FILE *fp = fopen(nomeFile, "w");
    if (fp == NULL) {
        fprintf(stderr, "Errore: impossibile aprire '%s' in scrittura.\\n", nomeFile);
        exit(EXIT_FAILURE);
    }
    Nodo *curr = head;
    while (curr != NULL) {
        fprintf(fp, "%s %s %d %d %d %c %5.2f\\n",
                curr->data.nome, curr->data.cognome, curr->data.eta,
                curr->data.ordini, curr->data.pezzi, curr->data.turno,
                media(curr->data));
        curr = curr->next;
    }
    fclose(fp);
}

void stampaArtigiano(Artigiano a) {
    printf("%10s %10s %3d %3d %3d %c %5.2f\\n",
           a.nome, a.cognome, a.eta, a.ordini, a.pezzi, a.turno, media(a));
}

void stampaLista(Nodo *head) {
    Nodo *curr = head;
    while (curr != NULL) {
        stampaArtigiano(curr->data);
        curr = curr->next;
    }
}

void liberaLista(Nodo *head) {
    while (head != NULL) {
        Nodo *tmp = head;
        head = head->next;
        free(tmp);
    }
}`,
    dictionary: [
      { cmd: '#include <...>', lib: 'Preprocessore', desc: 'Include il file di intestazione (header) con i prototipi standard prima della compilazione.' },
      { cmd: '#define NOME val', lib: 'Preprocessore', desc: 'Sostituisce testualmente NOME con val. Evita numeri "magici" e rispetta il divieto di variabili globali.' },
      { cmd: 'typedef struct { ... } T;', lib: 'Linguaggio C', desc: 'Crea un nuovo tipo dato composto (record) T che raggruppa campi eterogenei sotto un unico nome.' },
      { cmd: 'int argc, char *argv[]', lib: 'main', desc: 'Ricevono i parametri da riga di comando: argc è il conteggio, argv l\'array delle stringhe.' },
      { cmd: 'strlen(s)', lib: '<string.h>', desc: 'Calcola la lunghezza di una stringa C (escludendo il terminatore \'\\0\').' },
      { cmd: 'snprintf(dst, n, fmt, ...)', lib: '<stdio.h>', desc: 'Scrive una stringa formattata in dst senza superare n byte (previene buffer overflow).' },
      { cmd: 'fopen(nome, modo)', lib: '<stdio.h>', desc: 'Apre un file e restituisce FILE * ("r" lettura, "w" scrittura; NULL se fallisce).' },
      { cmd: 'fclose(fp)', lib: '<stdio.h>', desc: 'Chiude il file, svuota i buffer di scrittura su disco e libera le risorse dell\'OS.' },
      { cmd: 'fscanf(fp, fmt, ...)', lib: '<stdio.h>', desc: 'Legge dati formattati dal file e restituisce il numero di elementi letti correttamente (qui 6).' },
      { cmd: 'fprintf(fp, fmt, ...)', lib: '<stdio.h>', desc: 'Come printf, ma scrive su uno stream indicato: file (fp) o errori (stderr).' },
      { cmd: 'stderr', lib: '<stdio.h>', desc: 'Canale standard per i messaggi di errore (separato da stdout), richiesto dalla traccia.' },
      { cmd: 'malloc(sizeof(Nodo))', lib: '<stdlib.h>', desc: 'Alloca sullo Heap esattamente i byte di un Nodo e restituisce l\'indirizzo (o NULL).' },
      { cmd: 'free(ptr)', lib: '<stdlib.h>', desc: 'Libera memoria allocata con malloc. Va chiamata per ogni nodo per evitare memory leak.' },
      { cmd: 'exit(EXIT_FAILURE)', lib: '<stdlib.h>', desc: 'Interrompe subito il programma restituendo un codice d\'errore diverso da 0 all\'OS.' },
      { cmd: 'return EXIT_SUCCESS;', lib: '<stdlib.h>', desc: 'Termina normalmente il main restituendo 0 al sistema operativo.' },
      { cmd: 'const char *nomeFile', lib: 'Linguaggio C', desc: 'La funzione può solo leggere la stringa nomeFile senza modificarla.' },
      { cmd: 'Nodo **head', lib: 'Linguaggio C', desc: 'Doppio puntatore: permette alla funzione di aggiornare quale nodo è la testa della lista nel chiamante.' },
      { cmd: 'ptr->campo', lib: 'Linguaggio C', desc: 'Operatore freccia: scorciatoia per (*ptr).campo su puntatori a struct.' },
      { cmd: '(float)a.pezzi', lib: 'Linguaggio C', desc: 'Cast esplicito: evita il troncamento della divisione tra interi.' },
      { cmd: '%10s / %5.2f / " %c"', lib: 'Specificatori', desc: '%10s: max 10 char in input. %5.2f: float largo 5 con 2 decimali. " %c": ignora gli spazi prima del carattere.' },
      { cmd: 'NULL', lib: 'stdio/stdlib', desc: 'Puntatore vuoto (lista vuota, fine lista o errore di fopen/malloc).' }
    ],
    inputFilename: 'input.txt',
    inputData: `Grace Taylor 23 105 185 P
Bob Wilson 29 102 182 M
David Johnson 31 79 172 M
Alice Davis 35 70 175 P
Julia Moore 41 48 150 P
Emma Jones 42 81 160 P
Charlie Williams 48 118 168 M
Hannah Smith 55 63 149 P
Ian Miller 63 67 145 M
Frank Brown 67 92 198 M`,
    expectedOutput: `=======PUNTO 1=======
input = input.txt, output = myout.txt

=======PUNTO 2=======
     Grace     Taylor  23 105 185 P  1.76
       Bob      Wilson  29 102 182 M  1.78
     David    Johnson  31  79 172 M  2.18
     Alice      Davis  35  70 175 P  2.50
     Julia      Moore  41  48 150 P  3.12
      Emma      Jones  42  81 160 P  1.98
   Charlie   Williams  48 118 168 M  1.42
    Hannah      Smith  55  63 149 P  2.37
       Ian     Miller  63  67 145 M  2.16
     Frank      Brown  67  92 198 M  2.15

=======PUNTO 3=======
     Julia      Moore  41  48 150 P  3.12

=======PUNTO 4=======
Lista A: (7 nodi rimasti)
Lista B (e file myout.txt):
Hannah Smith 55 63 149 P  2.37
Alice Davis 35 70 175 P  2.50
Julia Moore 41 48 150 P  3.12`,
    mistakes: [
      'Dimenticare il doppio puntatore **head in inserisciOrdinato, inserisciInTesta o getMax.',
      'Usare variabili globali (penalità grave in traccia).',
      'Dimenticare lo spazio in " %c" dentro fscanf.',
      'Duplicare i nodi con una nuova malloc invece di spostare il puntatore da A a B.',
      'Dimenticare di controllare fopen == NULL e malloc == NULL.',
      'Dimenticare fclose e free a fine programma.'
    ],
    extraNoteTitle: 'Curiosità IEEE 754 — Julia Moore (3.12)',
    extraNoteBody: '150.0f / 48.0f vale esattamente 3.125. Lo standard IEEE 754 usato da printf arrotonda al pari più vicino (round half to even), quindi stampa 3.12 esattamente come nell\'output di controllo del compito!'
  }
];
