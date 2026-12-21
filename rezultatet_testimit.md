# Rezultatet e testimit të logjikës

Testuar më 18.12.2026 me Node.js, duke simuluar elementet DOM, confirm dhe localStorage. Nuk është test në shfletues real.

| Testi | Rezultati i simulimit |
|---|---|
| TC01 | Kaloi |
| TC02 | Kaloi |
| TC03 | Kaloi |
| TC04 | Kaloi |
| TC05 | Kaloi |
| TC06 | Kaloi |
| TC07 | Kaloi |
| TC08 | Kaloi |
| TC09 | Kaloi |
| TC10 | Kaloi |

Testimi vizual, në telefon, Console dhe GitHub Pages duhet të kryhet në shfletues. Chromium nuk u hap në mjedisin e testimit.

## Kontroll SQL në SQLite

Schema u përshtat vetëm për test duke hequr AUTO_INCREMENT; skedarët origjinalë mbeten për MySQL.

- klasat: 5 rreshta.
- nxenesit: 5 rreshta.
- lendet: 5 rreshta.
- oret: 5 rreshta.
- mungesat: 5 rreshta.
- Refuzuar: FOREIGN KEY constraint failed
- Refuzuar: CHECK constraint failed: ora BETWEEN 1 AND 8

MySQL/phpMyAdmin mbetet për t’u testuar veçmas.
