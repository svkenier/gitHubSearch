import { Typography, Box, Card, CardContent, Avatar, Chip, Stack, Link } from "@mui/material"
import type { GitHubUser } from "../types/github"
import PersonIcon from '@mui/icons-material/Person'
import GroupIcon from '@mui/icons-material/Group'
import FolderIcon from '@mui/icons-material/Folder'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import BusinessIcon from '@mui/icons-material/Business'

export const UserCard = ({data}: {data?: GitHubUser}) => {
  if (!data) return null

  return (
    <Card 
      elevation={0}
      sx={{ 
        maxWidth: 800, 
        mx: 'auto', 
        mt: 4,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Header con Avatar y Nombre */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
          <Avatar
            src={data.avatar_url}
            alt={data.login}
            sx={{ 
              width: 100, 
              height: 100,
              border: '3px solid',
              borderColor: 'primary.main'
            }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography 
              variant="h4" 
              fontWeight={600}
              sx={{ mb: 0.5 }}
            >
              {data.login}
            </Typography>
            <Link 
              href={data.html_url} 
              target="_blank" 
              rel="noopener"
              sx={{ 
                color: 'text.secondary',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              @{data.login}
            </Link>
          </Box>
        </Box>

        {/* Bio */}
        {data.bio && (
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ mb: 3, lineHeight: 1.6 }}
          >
            {data.bio}
          </Typography>
        )}

        {/* Location y Company */}
        {(data.location || data.company) && (
          <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            {data.location && (
              <Chip
                icon={<LocationOnIcon />}
                label={data.location}
                variant="outlined"
                size="small"
              />
            )}
            {data.company && (
              <Chip
                icon={<BusinessIcon />}
                label={data.company}
                variant="outlined"
                size="small"
              />
            )}
          </Stack>
        )}

        {/* Stats */}
        <Stack 
          direction="row" 
          spacing={3}
          sx={{
            pt: 3,
            borderTop: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PersonIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>{data.followers}</strong> Followers
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <GroupIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>{data.following}</strong> Following
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FolderIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              <strong>{data.public_repos}</strong> Repos
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}
