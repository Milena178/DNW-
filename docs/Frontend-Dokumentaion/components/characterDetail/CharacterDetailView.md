# CharacterDetailView

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Lädt die Detaildaten eines Charakters entweder für den DM-Modus (per `characterId`) oder für den Spieler-Modus (per `campaignId` und `playerId`) und zeigt Lade-, Fehler- sowie "kein Charakter vorhanden"-Zustände an. Sobald die Daten vorliegen, wird der Charakter über `GeneralOverviewTab` gerendert. Im Spieler-Modus ohne vorhandenen Charakter wird ein Button zum Erstellen eines neuen Charakters angezeigt.

## Dateipfad
`src/components/characterDetail/CharacterDetailView.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente auf Charakter-Detailseiten verwendet (sowohl im Spieler- als auch im DM-Kontext).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| mode | `'player'` | Modus für Spieleransicht |
| campaignId | `string` (optional, nur im `player`-Modus) | ID der Kampagne, zu der der Charakter gehört |
| playerId | `string` (nur im `player`-Modus) | ID des Spielers |
| mode | `'dm'` | Modus für DM-Ansicht |
| characterId | `number` (nur im `dm`-Modus) | ID des anzuzeigenden Charakters |

## Verwendete Imports
- React: (keine expliziten Hooks-Importe, useNavigate aus react-router)
- Mantine: Text, Alert, Group, Loader
- Sonstige: @tanstack/react-query (useQuery), react-router (useNavigate)

## Verwendete Endpoints/APIs
character.ts: fetchCharacterByCampaignIdAndPlayerName, fetchCharacterDetailById

## Verwendete eigene Komponenten
- [GeneralOverviewTab](./tabs/GeneralOverviewTab.md)
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Text, Alert, Group, Loader
