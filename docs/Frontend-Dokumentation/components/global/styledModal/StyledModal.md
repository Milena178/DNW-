# StyledModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Wiederverwendbares, individuell gestyltes Modal auf Basis von Mantines `Modal`-Komponente mit eigenem Header (Titel und Schließen-Button), Art-Deco-Ecken-Dekorationen und einem Inhaltsbereich für beliebige Kindelemente.

## Dateipfad
`src/components/global/styledModal/StyledModal.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element für Modals in zahlreichen Seiten und Komponenten verwendet (z.B. `CampaignManageModal`, `JoinCampaignModal`, `NpcOverviewTemp`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | `boolean` | Steuert die Sichtbarkeit des Modals |
| onClose | `() => void` | Callback zum Schließen des Modals |
| title | `string` | Titel im Modal-Header |
| children | `React.ReactNode` | Inhalt des Modals |
| size | `string \| number` (optional, Default `'md'`) | Größe des Modals |

## Verwendete Imports
- React: React (als Namespace für `React.ReactNode`)
- Mantine: Modal, ActionIcon, Title
- Sonstige: @tabler/icons-react (IconX)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Modal, ActionIcon, Title
