import type { SexEnumType } from '@shared/index';
import creature1 from '../../assets/placeholder/Creature1.png';
import creature2 from '../../assets/placeholder/Creature2.png';

export type CreatureResourceKey = 'health' | 'mana' | 'focus' | 'wrath';

export type CreatureType = {
  id: string;
  name: string;
  sex: SexEnumType;
  imageUrl: string;
  stats: {
    floating: {
      speed: number;
      rank: number;
      threat: number;
    };
    resources: Record<CreatureResourceKey, { current: number; max: number }>;
  };
  profile: {
    species: string;
    archetype: string;
    habitat: string;
    temperament: string;
    diet: string;
    size: string;
    ageEstimate: string;
    originRegion: string;
    languages: string[];
    traits: string[];
    weaknesses: string[];
    notes: string;
  };
};

export const DUMMY_CREATURES: CreatureType[] = [
  {
    id: '1',
    name: 'Feuerkralle',
    sex: 'male',
    imageUrl: creature1,
    stats: {
      floating: { speed: 9, rank: 28, threat: 3 },
      resources: {
        health: { current: 1337, max: 1500 },
        mana: { current: 37, max: 100 },
        focus: { current: 21, max: 50 },
        wrath: { current: 9, max: 10 },
      },
    },
    profile: {
      species: 'Flammen-Basilisk',
      archetype: 'Vorderlinien-Brecher',
      habitat: 'Vulkanhänge und verglaste Schluchten',
      temperament: 'Aggressiv, aber gegenüber Rudelbindung loyal',
      diet: 'Erzreiche Gesteine, Aschepilze und Fleisch',
      size: 'Groß (2,4 m Schulterhöhe)',
      ageEstimate: '102 Jahre',
      originRegion: 'Aschegrat von Dravon',
      languages: ['Drakonisch', 'Kommandorufe'],
      traits: ['Hitzebeständig', 'Panzerhaut', 'Stoßangriff'],
      weaknesses: ['Kälteanfällig', 'Träge in sumpfigem Terrain'],
      notes:
        'Feuerkralle wurde als Belagerungsbestie ausgebildet und reagiert stark auf visuelle Kommandos. In engen Höhlensystemen verliert er durch seine Große schnell an Beweglichkeit.',
    },
  },
  {
    id: '2',
    name: 'Schattenweber',
    sex: 'female',
    imageUrl: creature2,
    stats: {
      floating: { speed: 12, rank: 15, threat: 5 },
      resources: {
        health: { current: 850, max: 850 },
        mana: { current: 120, max: 200 },
        focus: { current: 40, max: 50 },
        wrath: { current: 2, max: 10 },
      },
    },
    profile: {
      species: 'Nachtarachne',
      archetype: 'Kontroll- und Hinterhaltjäger',
      habitat: 'Ruinen, Katakomben und verlassene Schreine',
      temperament: 'Berechnend, territorial, extrem geduldig',
      diet: 'Kleine Säuger, Aas, magisch geladene Kokons',
      size: 'Mittel (1,6 m Körperlänge)',
      ageEstimate: '6 Jahre',
      originRegion: 'Nebelbecken von Sareth',
      languages: ['Silbenzischen', 'Gestenzeichen'],
      traits: ['Netzfalle', 'Schattenlauf', 'Giftresistenz'],
      weaknesses: ['Grelles Licht', 'Feuerflächen'],
      notes:
        'Schattenweber markiert Jagdreviere mit kaum sichtbaren Fäden. Bei direkter Konfrontation meidet er den Frontalangriff und zwingt Gegner in vorbereitete Engstellen.',
    },
  },
];
