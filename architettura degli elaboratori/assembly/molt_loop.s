              ;MOLTIPLICAZIONE

              mov     r0, #5
              mov     r1, #7

              mov     r2, #0 ; inzializzo registro risultato

loop_molt     
              cmp     r1, #0
              beq     end_risultato

              ;       R2 = R2 + 0
              add     r2, r2, r0

              sub     r1, r1, #1
              b       loop_molt

end_risultato 

