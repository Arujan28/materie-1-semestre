; MCD TRA DUE NUMERI
             mov     r0, #25
             mov     r1, #5


mcd_loop     
             cmp     r0, r1
             beq     end_loop

             cmp     r0, r1
             bgt     a_maggiore_b
             ;       se siamo qui allora R0 < R1
             sub     r1,r1,r0
             b       mcd_loop

a_maggiore_b 
             ;se     siamo qui allora R0 > R1
             sub     r0,r0,r1
             b       mcd_loop


end_loop     