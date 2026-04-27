import { useQuery } from '@tanstack/react-query'
import { fetchCharacter } from '../api/character'

export function CharacterSheet({ id }: { id: number }) {
    const { data: character, isLoading, error } = useQuery({ 
        queryKey: ['character', id], 
        queryFn: () => fetchCharacter(id)
    })

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error instanceof Error ? error.message : 'Unknown error'}</div>

    return (
        <>
            <h1>{character?.name}</h1>
            <p>Level: {character?.level}</p>
            <p>Gespielt von: {character?.player}</p>
        </>
    )
}