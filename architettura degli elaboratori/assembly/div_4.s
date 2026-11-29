          ;       Dato un array di interi a 32 bit di cui e' nota la lunghezza
          ;       calcolare il numero di elementi divisibili per 4.

vettore_1 dcd     23,12,22,2,5,7,8,13

          mov     r0,#8 ; contatore principale dell'array
          mov     r1,#vettore_1 ; assegon a r1 l'indirizzo di memoria del primo elemento
          mov     r3,#0 ; contatore per contare gli elementi divisibili per 4


loop      
          cmp     r0,#0
          beq     end_loop

          ldr     r2,[r1],#4

          and     r4,r2,#3
          cmp     r4,#0
          beq     contatore
          sub     r0,r0,#1
          b       loop

contatore 

          add     r3,r3,#1
          sub     r0,r0,#1
          b       loop


end_loop  
