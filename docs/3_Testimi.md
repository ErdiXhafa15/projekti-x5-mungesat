# 3. Testimi
## Plani
- Qëllimi: verifikimi i kërkesave F1–F6 dhe i ruajtjes së të dhënave.
- Fushëveprimi: CRUD, validimi, kërkimi, filtrimi, statistikat dhe localStorage.
- Mjedisi: shfletues Chromium i planifikuar; simulimi i logjikës me Node.js u përdor kur shfletuesi nuk u hap.
- Të dhënat: 5 mungesa fillestare dhe të dhëna shtesë fiktive.
- Orari: para dorëzimit, rreth 30 minuta.
- Kriteri i përfundimit: kalojnë 10 testet dhe nuk ka gabime të pazgjidhura në Console.

## Rishkrimi i kërkesave të paqarta
| E paqartë | E matshme |
|---|---|
| Formulari të punojë mirë. | F2: formulari pranon vetëm vlera të vlefshme dhe orë të plota 1–8; nuk pranon dublikatë. |
| Të dhënat të mos humbasin. | F6: pas rifreskimit në të njëjtin shfletues, mungesat e ruajtura mbeten. |

## Rreziku
Shkallë: 1 = i ulët, 2 = mesatar, 3 = i lartë.
| Funksioni | Gjasa | Dëmi | Pikët | Prioritet |
|---|---:|---:|---:|---|
| Ruajtja lokale | 3 | 3 | 9 | 1 |
| Validimi | 2 | 3 | 6 | 2 |
| Fshirja | 2 | 2 | 4 | 3 |
| Kërkimi | 1 | 2 | 2 | 4 |

## Skenarët
- S1: hap regjistrin, shto mungesë, kontrollo listën dhe statistikat.
- S2: provo të dhëna të vlefshme, të pavlefshme dhe dublikata.
- S3: ndrysho statusin, anulo fshirjen, pastaj konfirmo fshirjen.
- S4: kombino kërkimin dhe filtrin; rifresko faqen dhe kontrollo ruajtjen.

## 10 raste testimi
Çdo test nis me pesë rekordet e paracaktuara në një sesion të ri; TC02–TC04 përdorin Ardi Drita, Matematikë, 18.12.2026.
| ID | Lloji | Parakushti | Hapat dhe të dhënat | Rezultati i pritur |
|---|---|---|---|---|
| TC01 | Pozitiv | Faqja hapet | Hap faqen | 5 mungesa, 2 të arsyetuara, 3 të paarsyetuara |
| TC02 | Pozitiv | Formulari bosh | Plotëso fushat; ora 1; Ruaj | 6 rekorde, total 6 |
| TC03 | Negativ | Formulari bosh | Plotëso fushat; ora 0; Ruaj | Mesazh 1–8; total 5 |
| TC04 | Negativ | Formulari bosh | Plotëso fushat; ora 9; Ruaj | Mesazh 1–8; total 5 |
| TC05 | Negativ | Ekziston rekordi 1 | Ardi, Matematikë, 14.12.2026, ora 1; Ruaj | Mesazh për dublikatë |
| TC06 | Pozitiv | Rekordi 1 ekziston | Ndrysho statusin në paarsyetuar | Total 5; arsyetuara 1, paarsyetuara 4 |
| TC07 | I pazakontë | Rekordi 1 ekziston | Fshi; anulo konfirmimin; Fshi; prano | Pas anulimit 5; pas konfirmimit 4 |
| TC08 | Pozitiv | 5 rekorde | Kërko "era"; filtro paarsyetuar; pastaj arsyetuar | Fillimisht 1 rekord; pastaj 0 dhe mesazh |
| TC09 | Pozitiv/kufi | Formulari bosh | Shto Ardi, Matematikë, 18.12.2026, ora 8; rifresko | Rekordi vazhdon të shfaqet; total 6 |
| TC10 | Negativ | Formulari bosh | Kliko Ruaj pa plotësuar | Mesazh i qartë; total 5 |

## Ekuivalenca dhe kufijtë: ora
- Klasa e vlefshme: numra të plotë 1–8, përfaqësues 4.
- Klasa të pavlefshme: ≤0, ≥9, jo-numër, bosh, numër dhjetor (p.sh. 2.5).
- Vlerat kufitare: 0, 1, 2, 7, 8, 9. 0/9 refuzohen, 1/2/7/8 pranohen kur fushat e tjera janë të vlefshme.

## Matrica e gjurmueshmërisë
| Kërkesa | Testet |
|---|---|
| F1 | TC01, TC06, TC09 |
| F2 | TC02, TC03, TC04, TC05, TC09, TC10 |
| F3 | TC06, TC07 |
| F4 | TC08 |
| F5 | TC01, TC02, TC06, TC07 |
| F6 | TC09 |
| J1 | Kontrolli mobil |
| J2 | Inspektimi i kodit (textContent) |
| J3 | TC01 dhe kontrolli i Console |

## Rezultatet
Shih raportin e ekzekutimit në docs/rezultatet_testimit.md. Testet në GitHub Pages dhe phpMyAdmin nuk konsiderohen të kryera derisa të ekzekutohen në ato mjedise.
