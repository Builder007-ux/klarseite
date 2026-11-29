# Musterbetrieb Elektro – Demo-Website (fiktiv)

Fiktiver Musterbetrieb für Elektroinstallation, Reparatur, Smart Home und Prüfung.
Die Website dient als Demo-Projekt für ein Webdesign-Portfolio. Sie enthält keine echten Daten.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero, Leistungen, Ablauf, Referenzen (Platzhalter), Aufruf zum Handeln |
| `leistungen.html` | Vier Leistungen mit Umfang und Ausschlüssen |
| `ueber-uns.html` | Platzhalter für Geschichte, Team und Eckdaten, drei Arbeitsgrundsätze |
| `referenzen.html` | Platzhalter, bis Auftraggeber zustimmen |
| `kontakt.html` | Kontaktdaten (Platzhalter) und Demo-Formular |
| `impressum.html` | Platzhalter für die Pflichtangaben |
| `datenschutz.html` | Platzhalter für die Datenschutzerklärung |
| `assets/site.css` | Gemeinsame Gestaltung, Farben als Variablen |
| `assets/site.js` | Menü auf dem Handy, Demo-Formular, Animationsstart |
| `assets/motion.css`, `assets/motion.js` | Motion-Bibliothek aus dem Skill `motion` (unverändert) |
| `assets/MOTION-LICENSE.txt` | MIT-Lizenz der Motion-Bibliothek |

## Entscheidungen

- **Technik:** Statisches HTML, CSS und JavaScript ohne Build-Schritt. Next.js oder Astro wurden nicht
  gewählt, weil in der Arbeitsumgebung keine Pakete installiert werden können und die Seite
  keine serverseitige Logik braucht. Bei Bedarf lässt sich das später in Astro überführen.
- **Schrift:** Archivo mit Breitenachse (Expanded für Überschriften). Eingebunden über Google Fonts.
  Dafür entsteht eine Verbindung zu Google. Der Datenschutztext weist darauf hin.
- **Farben:** Marineblau als Grund, Elektro-Blau als einziger Akzent. Die Farbrollen des Motion-Skills
  sind in `site.css` auf diese Markenfarben umgestellt.
- **Animation:** Eine Messlinie im Hero, eine Reveal-Einblendung bei Abschnitten und das Stagger
  der Service-Karten. Keine weiteren Effekte. Bei `prefers-reduced-motion` ist alles sofort sichtbar.
- **Fotos:** Keine Stockfotos. Platzhalterflächen sind als „Foto folgt“ markiert.
- **Noindex:** Alle Seiten tragen `noindex`, damit die Demo nicht in Suchmaschinen erscheint.

## Platzhalter, die vor einer echten Nutzung ersetzt werden müssen

- Firmenname, Anschrift, Telefon, E-Mail (überall als Beispielwerte)
- Qualifikation, Einsatzgebiet, Gründungsjahr, Erreichbarkeit (`ueber-uns.html`)
- Teamfoto und Projektfotos
- Referenzen, erst mit schriftlicher Zustimmung der Auftraggeber
- Impressum und Datenschutzerklärung, anwaltlich zu prüfen
- Einwilligungstext im Kontaktformular

## Formular

Das Formular ist eine Demo. Es sendet keine Daten und zeigt nur einen Hinweis. Für eine echte Nutzung
braucht es einen Dienst, der die Nachricht weiterleitet, und einen Auftragsverarbeitungsvertrag.

## Prüfung, die durchgeführt wurde

- JavaScript-Syntax beider Skripte geprüft
- Alle internen Links und Sprunganker auf Existenz geprüft
- Alle Asset-Pfade geprüft
- Doppelte IDs und ausgeglichene Tags geprüft

## Prüfung, die nicht durchgeführt wurde

- Darstellung in Browsern, auf Handy und Tablet (muss manuell geschehen)
- Lesbarkeit der Kontraste, Tastaturbedienung und Bildschirmleser (muss mit Werkzeugen geprüft werden)
- Ladezeit und Lighthouse-Wert
- Rechtliche Prüfung aller Texte
