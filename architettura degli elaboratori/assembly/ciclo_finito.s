
                mov     r0, #10

loop            
                ;       condizione <--- termina il ciclo se r0 == 0
                cmp     r0, #0
                beq     fuori_dal_ciclo

                sub     r0,r0,#1
                b       loop

fuori_dal_ciclo 