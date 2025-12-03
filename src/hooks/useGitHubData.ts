import { useQuery } from '@tanstack/react-query'
import type { GitHubUser } from '../types/github'

export const useGitHubData = (username: string) => {
  //  a las funciones se asingnan las interfaces por medio de genericos (<nombre de la interface>) 
  // y a los tipos de datos se les da el tipo esticto (name: string)

  return useQuery<GitHubUser>({
    queryKey: ['githubUser', username],
    queryFn: () =>
      fetch(`https://api.github.com/users/${username}`).then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch user data')
        }
        return res.json()
      }),
    enabled: !!username, // Solo hace la petición si username no está vacío
  })
}
