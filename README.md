# KegBuddy® – Projektkoncept & Dokumentation

Dette dokument forklarer den overordnede idé bag KegBuddy® dropshipping-hjemmesiden samt en detaljeret beskrivelse af, hvad der er blevet implementeret.

---

## 🎯 Idéen bag det hele

**KegBuddy®** er en genbrugelig, slidstærk og stilren drikkebeholder i rustfrit stål (mini-keg format), som henvender sig direkte til et ungt og moderne publikum: **studerende, festivalgængere, campingentusiaster og sommerfest-værter**.

### Konceptets nøglepunkter:
1.  **Sælges 100% tom:** Det understreges tydeligt på siden, at beholderen leveres tom. Vi sælger ikke alkohol eller drikkevarer. Det er en *beholder*, og kunden bestemmer helt selv indholdet.
2.  **Praktisk & Genbrugelig:** Slip for at slæbe kasser med små dåser eller plastikflasker, der bliver varme og flade. KegBuddy® erstatter engangsemballage og gør det nemt at medbringe kolde drikke på en miljøvenlig måde.
3.  **Iskold i 6–8 timer:** Takket være det robuste fødevaregodkendte 304 stål holder drikkevarerne sig kolde i op til 6-8 timer afhængigt af omgivelserne (sol, skygge, starttemperatur).
4.  **Alsidighed og ansvarlighed:** Beholderen er lige så velegnet til sodavand, hjemmelavet fersken iste eller lemonade til en strandtur, som den er til øl og cocktails til forfesten eller kollegiet.

---

## 🛠️ Hvad er der blevet lavet?

Hjemmesiden er opbygget som en high-converting single-product landing page, der balancerer et vildt og ungt udtryk med en professionel og troværdig salgsstruktur. Siden er fuldstændig responsiv (mobilvenlig) og skrevet i ren HTML, CSS og JS (uden tunge frameworks).

Her er de vigtigste moduler, der er bygget:

### 1. Hero-sektion med festival-vibe
*   **Copywriting:** Dynamiske og ungdommelige overskrifter (*"Kolde drikke til campen, festen og festivalen"*).
*   **Sticker Badges:** Visuelle DTC-elementer i neongrøn, cyan og magenta, der skaber et streetwear-agtigt udtryk frem for en kedelig webshop.
*   **Tydelig Advarsel:** En fremtrædende disclaimer, der slår fast, at beholderen sælges tom, hvilket styrker troværdigheden og forventningsafstemmer med kunden med det samme.

### 2. Vælg Størrelse (2L, 4L og 5L)
*   En dedikeret sektion, der præsenterer de tre størrelser side om side med beskrivelser af deres optimale brug (2L til den lille tur, 4L til det stærke mellemvalg, 5L til de store camps).
*   **Interaktiv kobling:** Når man klikker på en størrelse (f.eks. *"Vælg 2L"*), ruller siden automatisk ned til konfigurator-bestillingen og vælger den pågældende størrelse.

### 3. "Perfekt til" & "Egenskaber"
*   Visuelt overskuelige grids med ikoner/emojis, der hurtigt viser anvendelsesmuligheder (havefest, kollegium, Roskilde Festival, gaveidé) og de tekniske fordele ved stålkonstruktionen.

### 4. Trin-for-trin Brugsvejledning
*   En overskuelig 6-trins tidslinje, der forklarer brugen af beholderen: 
    1. Rengør før brug ➡️ 2. Fyld kold væske i ➡️ 3. Luk tæt ➡️ 4. Tag den med ➡️ 5. Server fra hanen ➡️ 6. Rengør igen.

### 5. Skalerbar Drikkemixer (Inspiration)
*   En interaktiv opskriftsberegner. Brugeren kan vælge en drik (både med alkohol som *Gin & Tonic* og *Rom & Cola*, og alkoholfri som *Frisk Lemonade* og *Fersken Iste*).
*   **Dobbelt-parameter:** Ved at klikke på en størrelse (2L, 4L, 5L) omregner scriptet live mængden af ingredienser (f.eks. præcis hvor mange liter danskvand eller citronsaft, der skal i for at fylde beholderen helt op).
*   **CSS Animation:** Keg-grafikken til venstre fyldes med en flydende farve-gradient, der matcher den valgte driks udseende og beholderens størrelse.

### 6. Dynamisk Konfigurator & Indkøbskurv
*   Brugeren kan vælge beholderstørrelse, tilføje tilbehør (CO2 patroner eller rensesæt) og se prisen opdatere sig i realtid.
*   En funktionel slide-out indkøbskurv ("Festkurven") viser de valgte konfigurationer før betaling.

### 7. Betalingssimulation & Live GLS Pakketracking
*   For at give kunden den ultimative e-handelsoplevelse, har vi bygget en fuld betalingssimulation (MobilePay eller Kreditkort).
*   Efter betalingen vises en succes-skærm med en **interaktiv leveringstracker**, der simulerer GLS-pakkeprocessen i realtid (ordre modtaget ➡️ pakkes ➡️ afsendt ➡️ klar til afhentning).

---

## 💻 Teknisk struktur

Projektets filer ligger direkte i roden af din mappe:
*   [index.html](file:///c:/Users/mdch/Dropship/index.html) – Den semantiske HTML-opbygning af hele landingen pagen.
*   [styles.css](file:///c:/Users/mdch/Dropship/styles.css) – Alt design, neontema, typografi, flexbox/grid-layouts og responsivt design til mobilvisning.
*   [app.js](file:///c:/Users/mdch/Dropship/app.js) – Al interaktiv funktionalitet: prisskalering, cocktail-opskriftsberegner, kurv-styring og leveringssimulationen.
*   `assets/` – Indeholder de AI-genererede billeder af produktet i høj kvalitet.
