import { Box, Typography } from "@mui/material"

export const EmptyState = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        gap: 3
      }}
    >
      <Box
        component="img"
        src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
        alt="GitHub Logo"
        sx={{
          width: 200,
          height: 200,
          opacity: 0.3,
          filter: 'grayscale(100%)'
        }}
      />
      <Typography 
        variant="h5" 
        color="text.secondary"
        sx={{ opacity: 0.6 }}
      >
        Search for a GitHub user
      </Typography>
      <Typography 
        variant="body2" 
        color="text.secondary"
        sx={{ opacity: 0.5 }}
      >
        Type a username in the search bar above
      </Typography>
    </Box>
  )
}
