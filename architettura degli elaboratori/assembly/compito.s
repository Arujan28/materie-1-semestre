                  ;       Sia dato un vettori di interi a 32 bit di cui `e nota anche la lunghezza.
                  ;       1. Generare un nuovo vettore contenente gli elementi del vettore originario compresi
                  ;       all’interno di un intervallo [low, high] definibile tramite due costanti;
                  ;       2. Calcolare il minimo e il massimo del vettore generato e memorizzare il risultato in
                  ;       un’apposita locazione di memoria.

vettore_1         dcd     33,45,12,9,3,6,18
vettore_2         fill    4*8


                  mov     r0,#7 ; n-elementi del vettore_1

                  mov     r1,#10 ; costante low
                  mov     r2,#43 ; costante high

                  mov     r3,#vettore_1 ; assegnamo a r3 indirizzo del primo elemento del vettore


                  mov     r5,#vettore_2
                  mov     r6,#0 ; contatore lunghezza del vettore_2

loop              
                  cmp     r0,#0 ;appena arriva a zero usciamo dal loop
                  beq     controllo_max_min

                  ldr     r4,[r3],#4 ; assegnamo il valore presente nella prima posizione ;incrementiamo di un elemento

                  cmp     r4,r1 ; confronto se r4 è minore di low
                  blt     skip ; se soddisfa la condizione va dentro skip

                  cmp     r4,r2 ; confronto se r4 è maggiore di high
                  bgt     skip ; ; se soddisfa la condizione va dentro skip

                  str     r4,[r5],#4 ; prendo i valori che passano e li metto dentro vettore_2
                  add     r6,r6,#1 ; incremneto per sapere alal fine la lunghezza di vettore_2


skip              ;       andra semplicemente a decremnetare il nostro contatore e riportarci dentro il nostro loop

                  sub     r0,r0,#1
                  b       loop


controllo_max_min 


max               fill    4
min               fill    4
                  mov     r0,#vettore_2 ; riutilizziamo r0 (salvera indirizzo del primo elemento) per partire dal primo elemento di vettore_2
                  ldr     r9,[r0] ; utlizziamo r9 e salviamo il primo valore di vettore_2
                  mov     r7, r9 ; max
                  mov     r8,r9 ; min
                  sub     r6,r6,#1


loop_controllo    
                  cmp     r6,#0
                  beq     end_loop

                  add     r0,r0,#4
                  ldr     r9,[r0]

                  cmp     r9,r7
                  bgt     trovato_max

controllo_min     
                  cmp     r9,r8
                  blt     trovato_min

continua          

                  sub     r6,r6,#1
                  b       loop_controllo

trovato_max       

                  mov     r7,r9
                  b       controllo_min

trovato_min       

                  mov     r8,r9
                  b       continua

end_loop          

                  mov     r0,#max
                  str     r7,[r0]
                  mov     r0,#min
                  str     r8,[r0]




