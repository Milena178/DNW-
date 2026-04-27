export interface Character {
    id: number
    name: string
    level: number
    player: string

    sex: string
    age: number
    relativeAge: number
    height: number
    maritalStatus: string
    religion: string
    languages: string[]
    birthDate: Date
    ageStrength: number
    race: string
    occupation: string
}

export async function fetchCharacter(id: number): Promise<Character> {
    const response = await fetch(`/api/characters/${id}`);

    return response.json();
}