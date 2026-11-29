

           ;3.     Dato un array di interi a 32 bit di cui e' nota la lunghezza
           ;calcolare la media aritmetica di tutti gli elementi.

vettore_3  dcd     22,34,67,10,12,43,8,3

           mov     r0,#8
           mov     r1,#vettore_3

           mov     r3,#0
           mov     r4,#8

loop_somma 
           cmp     r0,#0
           beq     media
           ldr     r2,[r1],#4
           add     r3,r3,r2
           sub     r0,r0,#1

           b       loop_somma



media      
           cmp     r3,r4
           ble     end_loop

           sub     r3,r3,r4

           add     r0,r0,#1
           b       media

end_loop   