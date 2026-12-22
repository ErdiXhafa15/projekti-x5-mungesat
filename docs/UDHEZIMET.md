# Udhëzime para dorëzimit
1. Hape index.html, kontrollo shtimin, ndryshimin, fshirjen, filtrimin dhe rifreskimin.
2. Bëj screenshot real të faqes dhe ruaje si docs/screenshot.png. Ndrysho lidhjen në README.
3. Në phpMyAdmin importo schema.sql dhe seed.sql, pastaj ekzekuto provat negative veçmas. Shëno rezultatet reale.
4. Plotëso emrin/emrin e përdoruesit në README.
5. Krijo repository publik, ngarko skedarët dhe krijo commit-e të punës reale. Nuk janë krijuar commit-e fiktive apo me data të prapambetura. Detyra kërkon së paku 10 commit-e.
6. Aktivizo GitHub Pages, bëj smoke testin dhe plotëso README e dokumentin 4_Publikimi.md me lidhjen reale dhe rezultatet.
7. Dorëzo të dy lidhjet para afatit.

## Për prezantim
- HTML krijon strukturën, CSS stilin dhe JavaScript funksionet.
- localStorage ruan vargun e objekteve në shfletues; JSON.stringify e kthen në tekst dhe JSON.parse nga teksti në objekte.
- render() shfaq rekordin dhe rifreskon statistikat.
- validate() përdor if dhe for për të refuzuar vlera të gabuara dhe dublikata.
- save() e ruan vargun e ri; startEdit() mbush formularin; remove() kërkon konfirmim.
- SQL ka 5 tabela; mungesat është tabela ndërmjetëse e nxënësve dhe orëve (N:M).
- GitHub Pages publikon frontend statik dhe nuk ekzekuton SQL.
- Për simulimin e logjikës mund të ekzekutohet nga dosja kryesore: node docs/test-logjika.cjs.
