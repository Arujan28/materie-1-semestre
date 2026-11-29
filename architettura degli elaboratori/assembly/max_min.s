              ;
              ;       Ricerca del massimo e del minimo;
              ;



array         dcd     1,2,3,4,5

              mov     r0,#4
              mov     r1,#array 
              ldr     r2,[r1]
              mov     r3,r2
              mov     r4,r2



loop          

              cmp     r0, #0
              beq     end_loop
              add     r1,r1,#4
              ldr     r2,[r1]
              cmp     r2,r3
              bgt     trovato_max

controllo_min 
              cmp     r2,r4
              blt     trovato_min

continuo      
              sub     r0,r0,#1
              b       loop




trovato_max   
              mov     r3, r2

              b       controllo_min


trovato_min   
              mov     r4,r2
              b       continuo

end_loop      



