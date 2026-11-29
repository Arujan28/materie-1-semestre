         ;
         ;       Relizzare un programma che cerchi 48
         ;

         ;R0     deve contenere la lunghezza dell'array.

         ;R1     deve contenere il puntatore all'array.

         ;R2     deve contenere il valore da cercare.

         ;R5     deve contenere 1 se il valore viene trovato, altrimenti 0.

         ;La     ricerca deve terminare quando il valore viene trovato oppure quando sono stati controllati tutti gli elementi.

array    dcd     12, 22, 33, 48, 32, 66

         mov     r0,#6
         mov     r1,#array
         mov     r2,#48
         mov     r5,#0


loop     
         cmp     r0,#0
         beq     end_loop

         ldr     r3,[r1]
         cmp     r3,r2
         beq     found

         add     r1 ,r1 ,#4
         sub     r0, r0, #1

         b       loop

found    
         mov     r5,#1

end_loop 

