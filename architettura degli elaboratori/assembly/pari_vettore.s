          ;       data un array di 32 bit della quale sappiamo la sua lunghezza
          ;       individiurare i numeri pari del vettore
          ;       ed inserirli dentro un all'altro vettore


vett_1    dcd     2,4,5,6,7,89,5
vett_2    fill    4*7

          mov     r0,#7
          mov     r1,#vett_1
          mov     r3,#vett_2
          mov     r4,#0


loop      
          cmp     r0,#0
          beq     end_loop


          ldr     r2,[r1],#4


          and     r5,r2,#1
          cmp     r5,#0
          beq     inserisci
          sub     r0,r0,#1
          b       loop



inserisci 

          str     r2,[r3],#4
          add     r4,r4,#1
          sub     r0,r0,#1
          b       loop


end_loop  




