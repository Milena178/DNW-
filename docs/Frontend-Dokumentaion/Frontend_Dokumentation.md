# Frontend-Dokumentation – DnW

Diese Dokumentation beschreibt das Frontend des DnW-Projekts (`frontend/`). Sie gibt einen Überblick über die Ordnerstruktur, die Seiten- und Routing-Struktur, die verwendeten Technologien sowie ein Inhaltsverzeichnis mit Links zu den einzelnen Komponenten- und Seiten-Dokumentationen.

## Ordnerstruktur (frontend/src)

```
src/
├── api/                        # Zentrale API-Clients (Fetch-Funktionen pro Domäne)
│   ├── authClient.ts
│   ├── basicStats.ts
│   ├── campaigns.ts
│   ├── character.ts
│   ├── characterAbilities.ts
│   ├── characterCreation.ts
│   ├── helper.ts
│   ├── inventory.ts
│   ├── material.ts
│   └── user.ts
├── assets/                     # Bilder, Icons, Platzhalterbilder
├── components/                 # Wiederverwendbare Komponenten (nach Domäne gruppiert)
│   ├── auth/                   # Login, Profil-Einstellungen, Route-Schutz
│   ├── campaign/                # Kampagnen-Karten, Navigation, Erstellung
│   │   └── create/
│   ├── campaignDetail/          # Tabs & Modals der Kampagnen-Detailseite
│   ├── character/                # Charakter-Karten & -Modals (Übersicht)
│   ├── characterCreate/          # Formulare der Charaktererstellung
│   │   ├── abilitiesData/
│   │   ├── generalData/
│   │   └── talentsData/
│   ├── characterDetail/          # Charakter-Detailansicht inkl. Tabs
│   │   └── tabs/
│   │       └── inventory/
│   ├── creatures/                 # Kreaturen-Tab (Platzhalter/Temp)
│   │   └── tabs/
│   ├── dashboard/                 # Kampagnen-Übersicht (Carousel, Modals)
│   ├── global/                    # Generische UI-Bausteine (Button, Card, Modal, ...)
│   │   ├── button/
│   │   ├── carouselArrow/
│   │   ├── statsPopover/
│   │   ├── styledCard/
│   │   ├── styledDivider/
│   │   └── styledModal/
│   ├── header/                     # App-Header/Navigation
│   ├── material/                   # Material-Tab & Filter
│   └── npc/                         # NPC-Übersicht (Platzhalter/Temp)
├── content/                     # Statische Inhalte (z. B. rules.md)
├── contexts/                     # React-Contexts (Formular-/Auswahlzustände)
│   ├── AbilitiesSelectionContext.tsx
│   └── CharacterCreateFormContext.tsx
├── hooks/                       # Eigene React-Hooks
│   ├── useAbilitiesDnD.ts
│   ├── useRarityMagicFilter.ts
│   └── useSubAbilitiesExtraPoints.tsx
├── pages/                        # Seiten (Route-Ziele), nach Domäne gruppiert
│   ├── auth/                     # Login/Registrierung, Profil
│   ├── campaign/                  # Kampagnen-Detail, Archiv, Erstellung
│   │   └── create/
│   ├── character/                 # Charakterliste, Detail, Erstellung
│   │   ├── [id]/
│   │   └── create/
│   ├── dashboard/                 # Kampagnen-Übersicht
│   ├── index/                     # Startseite
│   ├── rules/                     # Regelwerk-Seite
│   └── testpage/                  # Test-/Sandbox-Seite
├── utils/                        # Hilfsfunktionen (Enums, Bilder, Typen)
├── App.tsx                        # Root-Komponente (Layout, Provider)
├── main.tsx                       # Einstiegspunkt (ReactDOM.render)
├── routes.ts                      # Zentrale Router-Konfiguration (react-router)
└── theme.ts                       # Mantine-Theme-Konfiguration
```

## Page-Struktur (Routing)

Das Routing wird zentral in [`src/routes.ts`](../frontend/src/routes.ts) mit `createBrowserRouter` (react-router) definiert. Alle Seiten werden innerhalb der `App`-Komponente (Layout mit Mantine `AppShell` + `Header`) über ein `<Outlet />` gerendert. Geschützte Routen liegen unter der [`ProtectedRoute`](components/auth/ProtectedRoute.md)-Komponente und sind nur mit Login erreichbar.

| URL-Pfad | Seite | Zugriff |
|---|---|---|
| `/` | [StartPage](pages/index/StartPage.md) | Öffentlich |
| `/login` | [AuthPage](pages/auth/AuthPage.md) | Öffentlich |
| `/rules` | [RulesPage](pages/rules/RulesPage.md) | Öffentlich |
| `/my-characters` | [MyCharactersPage](pages/character/MyCharactersPage.md) | Nur mit Login |
| `/profile` | [ProfilePage](pages/auth/ProfilePage.md) | Nur mit Login |
| `/character/:id` | [CharacterSingleViewPage](pages/character/id/CharacterSingleViewPage.md) | Nur mit Login |
| `/character/detail/:characterId` | [CharacterDetailPage](pages/character/id/CharacterDetailPage.md) | Nur mit Login |
| `/character/create` | [CharacterCreatePage](pages/character/create/CharacterCreatePage.md) | Nur mit Login |
| `/dashboard` | [CampaignOverviewPage](pages/dashboard/CampaignOverviewPage.md) | Nur mit Login |
| `/campaigns/archived` | [ArchivedCampaignsPage](pages/campaign/ArchivedCampaignsPage.md) | Nur mit Login |
| `/campaign/:id/:tab?` | [CampaignDetailPage](pages/campaign/CampaignDetailPage.md) | Nur mit Login |
| `/campaign/create` | [CreateCampaignPage](pages/campaign/create/CreateCampaignPage.md) | Nur mit Login |

## Verwendete Technologien

### Basis / Build
- **React 19** – UI-Bibliothek (Function Components, Hooks)
- **TypeScript** – Typsicherheit
- **Vite** – Dev-Server & Build-Tool
- **react-router 7** – Client-seitiges Routing (`createBrowserRouter`, `Outlet`, `useNavigate`, ...)

### UI / Styling
- **Mantine Core (`@mantine/core`)** – Komponenten-Bibliothek (Layout, Formulare, Buttons, Modals, Tabellen, ...)
- **Mantine Form (`@mantine/form`)** – Formular-State-Management & Validierung
- **Mantine Hooks (`@mantine/hooks`)** – Utility-Hooks (z. B. `useDisclosure`, `useMediaQuery`)
- **Mantine Notifications (`@mantine/notifications`)** – Toast-Benachrichtigungen
- **Mantine Carousel (`@mantine/carousel`)** + **embla-carousel-react** – Karussell-Komponenten (z. B. Kampagnen-Übersicht)
- **CSS-Module & PostCSS** (`postcss-preset-mantine`, `postcss-simple-vars`) – Komponenten-Styling
- **@tabler/icons-react** / **@phosphor-icons/react** – Icon-Sets
- **clsx** – Bedingtes Zusammenstellen von CSS-Klassen

### Datenhaltung / API-Kommunikation
- **@tanstack/react-query** (+ **react-query-devtools**) – Server-State-Management, Caching, Queries/Mutations für alle API-Aufrufe
- **eigene `src/api/*`-Module** – gekapselte Fetch-Funktionen pro Domäne (Auth, Kampagnen, Charaktere, Fähigkeiten, Inventar, Material, Nutzer)
- **better-auth** – Authentifizierung (Login/Session-Handling, siehe `authClient.ts`)
- **zod** – Schema-Validierung (z. B. Formular-/API-Daten)

### Sonstiges
- **react-markdown** + **rehype-slug** + **rehype-autolink-headings** – Rendering von Markdown-Inhalten (z. B. Regelwerk unter `src/content/rules.md`)
- **react-number-format** – Formatierte Zahlen-Inputs
- **react-remove-scroll** – Scroll-Lock (z. B. für Modals)
- **@floating-ui/react** – Positionierung von Popovers/Tooltips
- **shared-types** – Im Monorepo geteilte TypeScript-Typen zwischen Frontend und Backend

### Technologie-Zuordnung nach Aufgabe

| Aufgabe | Technologie |
|---|---|
| Routing / Seitennavigation | react-router |
| UI-Komponenten & Layout | Mantine Core, AppShell |
| Formulare & Validierung | Mantine Form, zod |
| Server-State / API-Calls | @tanstack/react-query, eigene `src/api`-Module |
| Authentifizierung | better-auth, `ProtectedRoute` |
| Benachrichtigungen | Mantine Notifications |
| Icons | @tabler/icons-react, @phosphor-icons/react |
| Karussells | @mantine/carousel, embla-carousel-react |
| Markdown-Inhalte | react-markdown, rehype-slug, rehype-autolink-headings |
| Styling | CSS-Module, PostCSS (postcss-preset-mantine) |
| Geteilte Typen | shared-types |

## Inhaltsverzeichnis – Seiten

- [StartPage](pages/index/StartPage.md) — `/`
- [AuthPage](pages/auth/AuthPage.md) — `/login`
- [ProfilePage](pages/auth/ProfilePage.md) — `/profile`
- [RulesPage](pages/rules/RulesPage.md) — `/rules`
- [MyCharactersPage](pages/character/MyCharactersPage.md) — `/my-characters`
- [CharacterSingleViewPage](pages/character/id/CharacterSingleViewPage.md) — `/character/:id`
- [CharacterDetailPage](pages/character/id/CharacterDetailPage.md) — `/character/detail/:characterId`
- [CharacterCreatePage](pages/character/create/CharacterCreatePage.md) — `/character/create`
- [CampaignOverviewPage](pages/dashboard/CampaignOverviewPage.md) — `/dashboard`
- [ArchivedCampaignsPage](pages/campaign/ArchivedCampaignsPage.md) — `/campaigns/archived`
- [CampaignDetailPage](pages/campaign/CampaignDetailPage.md) — `/campaign/:id/:tab?`
- [CreateCampaignPage](pages/campaign/create/CreateCampaignPage.md) — `/campaign/create`

## Inhaltsverzeichnis – Komponenten

### auth
- [LoginForm](components/auth/LoginForm.md)
- [ProfileAvatarConfig](components/auth/ProfileAvatarConfig.md)
- [ProfileDataSettings](components/auth/ProfileDataSettings.md)
- [ProtectedRoute](components/auth/ProtectedRoute.md)

### campaign
- [CampaignCard](components/campaign/CampaignCard.md)
- [CampaignNavigationTabs](components/campaign/CampaignNavigationTabs.md)
- [EditCampaignModal](components/campaign/EditCampaignModal.md)
- [CreateCampaignForm](components/campaign/create/CreateCampaignForm.md)

### campaignDetail
- [AllCharactersTab](components/campaignDetail/AllCharactersTab.md)
- [CampaignDetailTab](components/campaignDetail/CampaignDetailTab.md)
- [CampaignPlayersSection](components/campaignDetail/CampaignPlayersSection.md)
- [InvitePlayerModal](components/campaignDetail/InvitePlayerModal.md)
- [LeaveCampaignModal](components/campaignDetail/LeaveCampaignModal.md)
- [ManagePlayersModal](components/campaignDetail/ManagePlayersModal.md)
- [PlayerCampaignDetailTab](components/campaignDetail/PlayerCampaignDetailTab.md)

### character
- [AddCharacterCard](components/character/AddCharacterCard.md)
- [CharacterCard](components/character/CharacterCard.md)
- [CharacterDetailModal](components/character/CharacterDetailModal.md)
- [MyCharactersCard](components/character/MyCharactersCard.md)

### characterCreate
- [AbilitiesCharacterForm](components/characterCreate/abilitiesData/AbilitiesCharacterForm.md)
- [MainAbilitiesForm](components/characterCreate/abilitiesData/MainAbilitiesForm.md)
- [SubAbilitiesForm](components/characterCreate/abilitiesData/SubAbilitiesForm.md)
- [CharacterImageDropzone](components/characterCreate/generalData/CharacterImageDropzone.md)
- [GeneralCharacterForm](components/characterCreate/generalData/GeneralCharacterForm.md)
- [GeneralForm](components/characterCreate/generalData/GeneralForm.md)
- [TalentsCharacterForm](components/characterCreate/talentsData/TalentsCharacterForm.md)

### characterDetail
- [CharacterAttributesTable](components/characterDetail/CharacterAttributesTable.md)
- [CharacterDetailView](components/characterDetail/CharacterDetailView.md)
- [CraftTabTemp](components/characterDetail/tabs/CraftTabTemp.md)
- [GeneralOverviewTab](components/characterDetail/tabs/GeneralOverviewTab.md)
- [GeneralTabTemp](components/characterDetail/tabs/GeneralTabTemp.md)
- [TalentsTabTemp](components/characterDetail/tabs/TalentsTabTemp.md)
- [ArmorTable](components/characterDetail/tabs/inventory/ArmorTable.md)
- [ClothingTable](components/characterDetail/tabs/inventory/ClothingTable.md)
- [GeneralInventoryTable](components/characterDetail/tabs/inventory/GeneralInventoryTable.md)
- [InventoryTabTemp](components/characterDetail/tabs/inventory/InventoryTabTemp.md)
- [ItemInfoModal](components/characterDetail/tabs/inventory/ItemInfoModal.md)
- [WeaponTable](components/characterDetail/tabs/inventory/WeaponTable.md)

### creatures
- [MyCreatureTabTemp](components/creatures/MyCreatureTabTemp.md)
- [GeneralTabTemp (creatures)](components/creatures/tabs/GeneralTabTemp.md)

### dashboard
- [CampaignCarousel](components/dashboard/CampaignCarousel.md)
- [CampaignManageModal](components/dashboard/CampaignManageModal.md)
- [JoinCampaignModal](components/dashboard/JoinCampaignModal.md)

### global
- [GeneralGenderIcon](components/global/GeneralGenderIcon.md)
- [Button](components/global/button/Button.md)
- [CarouselArrow](components/global/carouselArrow/CarouselArrow.md)
- [BasicStatPopover](components/global/statsPopover/BasicStatPopover.md)
- [GeneralPopover](components/global/statsPopover/GeneralPopover.md)
- [StyledCard](components/global/styledCard/StyledCard.md)
- [StyledDivider](components/global/styledDivider/StyledDivider.md)
- [StyledModal](components/global/styledModal/StyledModal.md)

### header
- [Header](components/header/Header.md)

### material
- [MaterialTabTemp](components/material/MaterialTabTemp.md)
- [RarityMagicFilterPopover](components/material/RarityMagicFilterPopover.md)

### npc
- [NpcOverviewTemp](components/npc/NpcOverviewTemp.md)
