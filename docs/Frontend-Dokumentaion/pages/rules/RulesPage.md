# RulesPage

**Typ:** Seite

## Beschreibung
Zeigt das Regelwerk der Anwendung an, dessen Inhalt aus einer Markdown-Datei (`src/content/rules.md`) geladen und mit `react-markdown` gerendert wird. Aus den h2/h3-Überschriften des Markdown-Inhalts wird automatisch ein Inhaltsverzeichnis (Anker-Links) generiert und in einer Karte neben dem Inhalt angezeigt.

## Dateipfad
`src/pages/rules/RulesPage.tsx`

## Routing
- **URL-Pfad:** `/rules`
- **Zugriff:** Öffentlich
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: useEffect, useState
- Mantine: Title, Text, Anchor, Stack
- Sonstige: react-markdown (ReactMarkdown), rehype-slug (rehypeSlug), rehype-autolink-headings (rehypeAutoLinkHeadings)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledCard](../../components/global/styledCard/StyledCard.md)
- [StyledDivider](../../components/global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Title, Text, Anchor, Stack
