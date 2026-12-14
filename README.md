# E-Town TCG Online

Der eigene Online-Client für das Trading Card Game **E-Town TCG**.

## Entwicklungsstand

Dies ist das erste Grundgerüst (Version 0.1.0). Aktuell enthält es eine erste Client-Oberfläche. Spiellogik, Kartenverwaltung und Online-Multiplayer werden anschließend ergänzt.

## Lokal starten

Voraussetzung: Node.js (LTS).

```bash
npm install
npm run dev
```

Danach die lokale Adresse öffnen, die Vite im Terminal anzeigt (normalerweise http://localhost:5173).

## Projektgrundsätze

- Das bestehende E-Town-Kartendesign ist die verbindliche visuelle Grundlage.
- Spielregeln werden nicht erfunden, sondern anhand des offiziellen E-Town-Regelwerks umgesetzt.
- Kartendaten und Spielregeln werden getrennt von der Darstellung entwickelt.
- Neue Erweiterungen sollen später ohne einen kompletten Umbau des Clients ergänzt werden.
