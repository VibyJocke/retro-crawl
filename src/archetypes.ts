export type Archetype = {
  name: string;
  vitality: number;
  strength: number;
  agility: number;
  armor: number;
};

export const archetypes: Archetype[] = [
  { name: "Vanguard", vitality: 7, strength: 3, agility: 1, armor: 2 },
  { name: "Scout", vitality: 5, strength: 2, agility: 4, armor: 1 },
  { name: "Wayfarer", vitality: 6, strength: 3, agility: 2, armor: 1 },
];
