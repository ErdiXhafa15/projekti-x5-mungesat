# 4. Publikimi
## Plani i publikimit
- Zhvillim: skedarët në kompjuter, testim me shfletues lokal.
- Testim: Chromium, pamja në telefon, validimi dhe ruajtja.
- Prodhim: GitHub Pages shërben index.html dhe skedarët CSS/JS përmes HTTPS. Nuk ka backend aktiv; SQL mbetet dokumentim.
- Siguria: vetëm të dhëna fiktive, pa fjalëkalime ose çelësa; textContent për tekstet. localStorage nuk është i përshtatshëm për të dhëna reale konfidenciale.
- Rollback: identifiko commit-in e fundit funksional, përdor git revert për ndryshimin problematik, shtyje në GitHub dhe kontrollo Pages. Ndryshimi i kodit nuk rikthen automatikisht të dhënat lokale të përdoruesit.

## Hapat
1. Krijo repository publik me emrin projekti-x5-mungesat.
2. Hidh skedarët nga dosja e projektit, duke ruajtur strukturën.
3. Në Settings → Pages, zgjidh Deploy from a branch, main dhe / (root), pastaj Save.
4. Prit publikimin dhe hap adresën që shfaq GitHub.
5. Shto lidhjen reale të Pages në README; kontrollo aplikacionin online.
6. Dorëzo dy lidhjet: repository dhe GitHub Pages.

## Smoke test online (për t'u kryer pas publikimit)
| Kontrolli | Statusi |
|---|---|
| Hapet faqja përmes HTTPS dhe shfaqet lista | Në pritje |
| Nuk ka gabime në Console | Në pritje |
| Shto një mungesë | Në pritje |
| Ndrysho dhe fshi mungesën e provës | Në pritje |
| Kërkimi, filtri dhe statistikat punojnë | Në pritje |
| Rifresko dhe kontrollo ruajtjen | Në pritje |

## Materialet e huaja
Asnjë foto, font ose ikonë e jashtme nuk shpërndahet; përdoren fontet e sistemit. Kodi origjinal i projektit është nën licencën MIT.
