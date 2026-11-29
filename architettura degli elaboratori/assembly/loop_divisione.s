               ;DIVISIONE

               mov     r0, #25  ;alla fine diventa il resto
               mov     r1, #3    

               mov     r2, #0 ; registro azzerato, in cui metteremo il risultato

loop_divisione 

               cmp     r0, #3
               blt     end_divisione

               sub     r0, r0, r1
               add     r2, r2, #1

               b       loop_divisione

end_divisione  
