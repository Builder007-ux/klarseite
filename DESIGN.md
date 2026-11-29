# DESIGN.md: Musterbetrieb-Demo-Service

Zielgruppe: Handwerksbetriebe in Heidelberg, die eine schwache Website haben.
Ziel der Seite: Vertrauen, Klarheit, schnelle Entscheidung.
Grundhaltung: nüchtern, handwerklich, sachlich. Keine Verspieltheit, kein SaaS-Look.

Hinweis: Diese Richtung basiert auf der Projektlage und den Vorgaben des Auftraggebers,
nicht auf der Auswertung echter Vergleichsseiten (UXKIN ist nicht verbunden).

## Farbe

Hell (Standard) / Dunkel (Wert in Klammern)

| Token | Wert | Rolle |
|---|---|---|
| `--bg` | #f2f0ea (#0f141a) | Seitenhintergrund |
| `--surface` | #ffffff (#17202a) | Karten und Formularflächen, nur wo nötig |
| `--text` | #17202a (#eef0f2) | Fließtext und Überschriften, Kontrast mind. 13:1 |
| `--text-muted` | #5f6873 (#a5aeb9) | Zweittext, Hinweise, mind. 4.5:1 auf `--bg` |
| `--primary` | #1c4fa0 (#6f9be0) | Buttons, Links, Fokus, Leitungslinie |
| `--primary-hover` | #173f82 (#8fb0ea) | Hover auf Buttons |
| `--line` | #cfccc3 (#2c3642) | Trennlinien, rein dekorativ, kein Textträger |
| `--notice` | #d9c44a (#d9c44a) | Hinweisbanner (Demo), nur Hintergrund, Text in `--text` |

Regeln: Blau ist der einzige Akzent. Gelb nur für den Demo-Hinweis.
Keine Verläufe, keine Schatten.

## Typografie

- Anzeige und Überschriften: **Barlow Condensed** 600 und 700
- Fließtext und Oberfläche: **Barlow** 400 und 500
- Zwei Schnitte derselben Familie: gleiche Herkunft, unterschiedliche Breite.

Skala (px / Zeilenhöhe):

| Stufe | Größe | Zeilenhöhe | Verwendung |
|---|---|---|---|
| display | 56 (mobil 38) | 1.02 | Hero-Überschrift |
| h1 | 40 | 1.1 | Seitentitel |
| h2 | 34 | 1.1 | Abschnittstitel |
| h3 | 22 | 1.2 | Leistungen, Pakete |
| lead | 19 | 1.5 | Einleitung unter der Hero-Überschrift |
| body | 17 | 1.65 | Fließtext, Mindestgröße 16 |
| small | 14 | 1.5 | Hinweise, Fußzeile |

Zeilenlänge: 60 bis 70 Zeichen, Fließtext nie breiter als 66ch.
Keine Großbuchstaben für Labels, keine Kürzel über Überschriften.

## Abstand

Skala auf 4-px-Basis: 4, 8, 12, 16, 24, 32, 48, 64, 96.

- Abschnitt: 64 vertikal (mobil 48)
- Inhaltsbreite: 1040 px, seitlicher Rand 20 px
- Komponenten innerhalb: 16 bis 24

## Form und Tiefe

- Radius: 0 für Buttons, Eingaben und Karten. Die Seite ist kantig, wie die Leitung.
- Schatten: keine. Tiefe entsteht durch Flächen und Linien.
- Fokus: 3 px Rahmen in `--primary`, 3 px Abstand zum Element.

## Komponenten

- **Button primär**: gefüllt in `--primary`, Text weiß. Hover `--primary-hover`. Mindesthöhe 44 px.
- **Button sekundär**: Text mit 2 px Unterstrich in `--text`. Hover Unterstrich in `--primary`.
- **Link**: `--primary`, Unterstrich bei Hover und Fokus. Nie allein durch Farbe unterscheidbar.
- **Eingabe**: nur Unterstrich 2 px. Fokus Unterstrich in `--primary`. Beschriftung immer sichtbar, nie nur Platzhalter.
- **Leistungszeile**: Trennlinie oben und unten, linke Leitung mit Knoten. Keine Karten.
- **Paket**: Spalten mit Überschrift, Preis, Liste der Leistungen. Das ausgewählte Paket wird durch eine Linie in `--primary` markiert, nicht durch Farbfläche.
- **Navigation**: linksbündig, Unterstrich bei Hover und aktivem Abschnitt.
- **Fußzeile**: Dunkelfläche in `--text` (Hell) bzw. `--surface` (Dunkel).
- **Zustände**: Hover, Fokus, deaktiviert (50 % Deckkraft), Fehler (Text in `--text` plus Hinweistext, nicht nur Farbe).

## Bildsprache

- Keine Stockfotos. Vorhandene Bilder stammen vom Kunden.
- Einzige Illustration: die Leitungslinie mit Knoten, in `--primary`.
- Icons: keine in der ersten Version. Falls nötig, ein einziges Set mit gleicher Strichstärke (2 px).
- Keine Emoji als Icons.

## Bewegung

- Genau eine Szene: die Leitung in der Hero-Fläche zeichnet sich einmal beim Laden (1,6 s, ease-out).
- Keine Animationen beim Scrollen, keine Effekte auf jeder Karte.
- `prefers-reduced-motion: reduce`: Leitung sofort vollständig, kein Übergang.

## Zugänglichkeit

- Kontrast nach WCAG AA: Text mindestens 4.5:1, große Schrift 3:1.
- Touch-Ziele mindestens 44 px.
- Tastaturbedienung vollständig, sichtbarer Fokus überall.
- Sprache auf `de`, Überschriften in logischer Reihenfolge.
