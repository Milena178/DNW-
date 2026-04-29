export interface Character {
  id: number;
  name: string;
  level: number;
  player: string;

  sex: string;
  age: number;
  relativeAge: number;
  height: number;
  maritalStatus: string;
  religion: string;
  languages: string[];
  birthDate: Date;
  ageStrength: number;
  race: string;
  occupation: string;
}

export async function fetchCharacter(id: number): Promise<Character> {
  const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
  const response = await fetch(`${apiUrl}/character/${id}`);

  return response.json();
}
