
               ;1.     Dato un array di interi a 32 bit di cui e' nota la lunghezza
               ;calcolare la somma di tutti gli elementi.



vettore_1      dcd     23,11,45,33,2,10,11,6

               mov     r0,#8
               mov     r1,#vettore_1

               mov     r3,#0

loop_somma     
               cmp     r0,#0
               beq     end_loop
               ldr     r2,[r1],#4
               add     r3,r3,r2

               sub     r0,r0,#1

               b       loop_somma
end_loop       





























