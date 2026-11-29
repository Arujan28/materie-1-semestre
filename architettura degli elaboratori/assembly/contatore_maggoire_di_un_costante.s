               ;2.     Dato un array di interi a 32 bit di cui e' nota la lunghezza
               ;calcolare il numero di elementi maggiori di una costante specificata.

vettore_2      dcd     12,45,3,10,23,6,49,45

               mov     r0,#8
               mov     r1,#vettore_2
               mov     r3,#22 ; costante per i vari confronti
               mov     r4,#0
loop_controllo 

               cmp     r0,#0
               beq     end_loop1

               ldr     r2,[r1],#4

               cmp     r2,r3
               bgt     conta

continua       
               sub     r0,r0,#1
               b       loop_controllo


conta          
               add     r4,r4,#1
               b       continua


end_loop1      