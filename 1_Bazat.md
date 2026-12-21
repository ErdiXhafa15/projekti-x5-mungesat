# 1. Bazat e zhvillimit
## Përshkrimi
Evidenca e mungesave është aplikacion web për mësimdhënësit që regjistrojnë dhe kontrollojnë mungesat e nxënësve. Ai zëvendëson listat e shpërndara me një regjistër të kërkueshëm. Të dhënat janë fiktive dhe nuk përdoret në shkollë reale.
## Lloji i aplikacionit

Projekti është aplikacion web statik, i orientuar për
përdorim nga mësimdhënësit. Përdoruesi ndërvepron
me të përmes shfletuesit. Aplikacioni është
i përshtatshëm për demonstrim dhe ushtrim shkollor.
## Arkitektura
![Arkitektura](arkitektura.png)

Aplikacioni aktual përdor HTML/CSS/JS në shfletues dhe localStorage si ruajtje lokale. Backendi dhe MySQL janë model i planifikuar për version të ardhshëm; GitHub Pages nuk ekzekuton PHP apo SQL. SQL është ushtrim i veçantë.
### Arkitektura me tri shtresa

1. Shtresa e prezantimit (Presentation Layer):
   HTML dhe CSS paraqesin ndërfaqen për përdoruesin.

2. Shtresa e logjikës (Application Layer):
   JavaScript kryen validimin, shtimin, ndryshimin,
   fshirjen, kërkimin dhe llogaritjen e statistikave.

3. Shtresa e të dhënave (Data Layer):
   Në versionin aktual përdoret localStorage.
   Në arkitekturën e planifikuar, kjo shtresë
   do të përdorë MySQL përmes backend-it.

Në versionin aktual, tri shtresat nuk janë të
implementuara si server i ndarë. Arkitektura
e plotë është model i planifikuar për të ardhmen.
## SDLC
- Planifikimi: përcaktova problemin dhe funksionet kryesore.
- Analiza: përgatita kërkesat dhe user stories.
- Dizajnimi: skicova ekranin, entitetet dhe ERD-në.
- Implementimi: ndërtova ndërfaqen, CRUD-in dhe ruajtjen lokale.
- Testimi: përgatita skenarët dhe kontrollova funksionet sipas dokumentit të testimit.
- Publikimi: përgatita projektin për GitHub Pages; aktivizimi kërkon llogarinë e autorit.
- Mirëmbajtja: pas publikimit mund të korrigjohen gabimet dhe të shtohen funksione.
## Algoritmi: validimi i mungesës
![Flowchart](flowchart.png)

```
FUNKSION valido(mungesa)
  NËSE fushat nuk janë të vlefshme OSE ora nuk është 1–8
    KTHE "Gabim"
  PËR çdo rekord NË mungesat
    NËSE rekordi nuk është ai që po ndryshohet DHE
      ka nxënësin, datën dhe orën e njëjtë
      KTHE "Mungesë e dyfishtë"
    FUND NËSE
  FUND PËR
  KTHE "E vlefshme"
FUND FUNKSION
```
## Teknologjitë
- HTML: strukturon formularin, tabelën, titujt dhe statistikat.
- CSS: paraqitja, ngjyrat dhe përshtatja në telefon.
- JavaScript: validimi, CRUD, kërkimi, statistikat dhe localStorage.
- SQL: për modelin relacional, krijimin e tabelave dhe të dhënat shembull; nuk lidhet me faqen statike.
## Tabelat
| Tabela | Çfarë ruan |
|---|---|
| klasat | Klasat e shkollës |
| nxenesit | Emrin fiktiv dhe klasën |
| lendet | Lëndët |
| oret | Orët mësimore sipas klasës, lëndës, datës dhe orës |
| mungesat | Lidhjen nxënës–orë dhe statusin |
## Licenca dhe materialet
MIT për kodin dhe dokumentet origjinale të projektit. Përdoren fontet e instaluara në sistem (system-ui, Arial, sans-serif); asnjë font nuk shpërndahet. Nuk ka fotografi ose ikona të shkarkuara; diagramet janë krijuar për projektin.
### Privatësia dhe siguria

Projekti përdor të dhëna fiktive dhe nuk përmban
informacione personale të nxënësve realë.

Të dhënat ruhen lokalisht në shfletues përmes
localStorage. Ato nuk dërgohen në server.

Përdoruesi duhet ta përdorë aplikacionin vetëm
me të dhëna demonstrative. Në versionin e ardhshëm
do të nevojiten autentikimi, autorizimi dhe
mbrojtja e të dhënave.
## Vlerësimi i çmimit (shembull)
| Përbërësi | Vlera |
|---|---:|
| 10 orë × 8 €/orë | 80 € |
| Shpenzime | 5 € |
| Fitimi 20% × 85 € | 17 € |
| Çmimi total | 102 € |
Ky është vlerësim hipotetik për detyrën, jo çmim real.
