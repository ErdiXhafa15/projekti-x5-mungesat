# 2. Dizajnimi
## Palët e interesit
- Mësimdhënësi: menaxhon mungesat.
- Kujdestari i klasës: kontrollon mungesat dhe statusin.
- Administrata: shqyrton statistikat.
- Nxënësi: përfiton nga evidenca e saktë; nuk ka llogari në prototip.

## Kërkesat funksionale
| ID | Kërkesa |
|---|---|
| F1 | Shfaq listën e mungesave me nxënësin, klasën, lëndën, datën, orën dhe statusin. |
| F2 | Shto një mungesë vetëm me fusha të vlefshme, orë 1–8 dhe pa dublikatë për nxënësin, datën dhe orën. |
| F3 | Ndrysho ose fshi një mungesë ekzistuese; fshirja kërkon konfirmim. |
| F4 | Kërko sipas emrit dhe filtro sipas statusit. |
| F5 | Shfaq numrin total, të arsyetuar dhe të paarsyetuar për të gjithë regjistrin. |
| F6 | Ruaj rekordet në localStorage dhe riktheji pas rifreskimit. |

## Kërkesat jofunksionale
- J1: ndërfaqja është e përdorshme në ekran 390 px; vetëm tabela mund të lëvizë horizontalisht.
- J2: të dhënat e shfaqura vendosen me textContent; nuk ka të dhëna personale reale.
- J3: faqja hapet pa varësi rrjeti të jashtme dhe pa instalime shtesë.

## User stories
1. Si mësimdhënës, dua të shtoj mungesë, që të mbaj evidencën.
2. Si mësimdhënës, dua të ndryshoj statusin, që të arsyetoj një mungesë.
3. Si mësimdhënës, dua të fshij një rekord të gabuar, që të ruaj saktësinë.
4. Si kujdestar klase, dua të kërkoj nxënësin, që të gjej mungesat e tij.
5. Si administrator, dua të shoh statistikat, që të kuptoj gjendjen e regjistrit.

## Skica
![Skica](../wireframe.png)

## Entitetet dhe atributet
Çdo ID është INT PRIMARY KEY AUTO_INCREMENT (automatikisht NOT NULL).
| Entiteti | Atributi | Tipi | Rregullat |
|---|---|---|---|
| klasat | emri | VARCHAR(20) | NOT NULL, UNIQUE |
| nxenesit | emri | VARCHAR(80) | NOT NULL |
| nxenesit | klasa_id | INT | NOT NULL, FK → klasat |
| lendet | emri | VARCHAR(60) | NOT NULL, UNIQUE |
| oret | klasa_id | INT | NOT NULL, FK → klasat |
| oret | lenda_id | INT | NOT NULL, FK → lendet |
| oret | data | DATE | NOT NULL |
| oret | ora | INT | NOT NULL, CHECK 1–8 |
| mungesat | nxenesi_id | INT | NOT NULL, FK → nxenesit |
| mungesat | ora_id | INT | NOT NULL, FK → oret |
| mungesat | statusi | VARCHAR(15) | NOT NULL, DEFAULT paarsyetuar, CHECK arsyetuar/paarsyetuar |

UNIQUE (klasa_id, data, ora) te oret; UNIQUE (nxenesi_id, ora_id) te mungesat.
Rregull biznesi: nxënësi dhe ora duhet t'i përkasin të njëjtës klasë; prototipi e merr klasën nga nxënësi. Për një sistem real SQL duhen edhe kontrolle serveri për këtë rregull.

## Matrica CRUD (role të planifikuara)
C = krijim, R = lexim, U = përditësim, D = fshirje.
| Tabela | Mësimdhënësi | Kujdestari | Administratori |
|---|---|---|---|
| klasat | R | R | CRUD |
| nxenesit | R | R | CRUD |
| lendet | R | R | CRUD |
| oret | R | R | CRUD |
| mungesat | CRUD | RU | CRUD |
Prototipi demonstron rolin e mësimdhënësit pa autentikim. Matrica nuk zbatohet si kontroll aksesi në faqen statike.

## ERD
![ERD](../erd.png)

- klasat 1:N nxenesit
- klasat 1:N oret
- lendet 1:N oret
- nxenesit N:M oret përmes tabelës mungesat; nxënësi mund të mungojë në disa orë dhe në një orë mund të mungojnë disa nxënës.
- PK identifikon rreshtin dhe FK e lidh me tabelën tjetër.
Burimi i diagramit: erd.drawio dhe erd.dot.

## Normalizimi
Tabela e keqe: Regjistri(nxenesi_id, emri_nxenesit, klasa_id, emri_klases, ora_id, data, ora, lenda_id, emri_lendes, statusi). Çelësi natyror i mungesës është (nxenesi_id, ora_id).
Shembull: (1, Ardi Drita, 1, X-1, 1, 2026-12-14, 1, 1, Matematikë, arsyetuar).
- Anomali shtimi: nuk mund të shtoj një lëndë pa regjistruar mungesë.
- Anomali ndryshimi: emri i lëndës përsëritet dhe mund të ndryshohet vetëm në disa rreshta.
- Anomali fshirjeje: fshirja e mungesës së fundit mund të humbë informacionin mbi lëndën.
- 1NF: një vlerë për çdo qelizë dhe një rresht për çdo kombinim nxënës–orë.
- 2NF: nxjerr të dhënat që varen vetëm nga nxenesi_id te Nxenesit dhe vetëm nga ora_id te Oret. Statusi varet nga kombinimi.
- 3NF: nxjerr emrat e klasave dhe lëndëve në Klasat dhe Lendet; ruaj FK në tabelat përkatëse. Nuk ruaj emrin e klasës/lëndës në mungesa. Rezultati janë pesë tabelat e ERD-së.

## SQL dhe provat negative
- database/schema.sql krijon pesë tabela.
- database/seed.sql shton nga pesë rreshta në secilën.
- database/teste_negative.sql përmban dy prova të pavarura.
- FK nxenesi_id = 999: pritet refuzim sepse nxënësi nuk ekziston.
- ora = 9: pritet refuzim nga CHECK.

Në phpMyAdmin krijo një databazë bosh, p.sh. evidenca_mungesave, dhe importo fillimisht schema.sql, pastaj seed.sql. Në skedën SQL ekzekuto secilën provë negative veçmas. Shëno mesazhin real të DB-së. Testimi në phpMyAdmin mbetet për t'u kryer nga autori.
