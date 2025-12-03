import { TextField, Box } from "@mui/material"
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'

interface SearchBarProps {
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
}

export const SearchBar = ({ handleSearch, value }: SearchBarProps) => {
  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <TextField
        fullWidth
        id="github-search"
        label="Search GitHub User"
        variant="outlined"
        onChange={handleSearch}
        value={value}
        placeholder="Enter username..."
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            backgroundColor: 'background.paper',
          }
        }}
      />
    </Box>
  )
}
