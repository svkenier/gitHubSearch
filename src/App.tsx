import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useGitHubData } from './hooks/useGitHubData'
import { Box, Container, Typography } from '@mui/material'
import { UserCard } from './components/UserCard'
import { SearchBar } from './components/SearchBar'
import { useSearchUser } from './hooks/useSearchUser'
import { EmptyState } from './components/EmptyState'

const queryClient = new QueryClient()

function App() {
  const {search, handleSearch} = useSearchUser()
  return (
    <QueryClientProvider client={queryClient}>
      <Container maxWidth="lg">
        <RepoData search={search} handleSearch={handleSearch}/>
      </Container>
    </QueryClientProvider>
  )
}

const RepoData = ({
  search,
  handleSearch
}: {
  search: string
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => {
  const { isPending, error, data } = useGitHubData(search)

  return (
    <>
      <SearchBar handleSearch={handleSearch} value={search} />
      
      {!search ? (
        <EmptyState />
      ) : isPending ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="text.secondary">Loading...</Typography>
        </Box>
      ) : error ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="error">
            An error has occurred: {error.message}
          </Typography>
        </Box>
      ) : (
        <UserCard data={data} />
      )}
    </>
  )
}

export default App
