import React from 'react'
import { Box, Typography, Card, CardContent } from '@mui/material'
import { Construction } from '@mui/icons-material'

interface Props {
  title: string
}

const PlaceholderPage: React.FC<Props> = ({ title }) => (
  <Box>
    <Typography variant="h5" fontWeight={700} gutterBottom>
      {title}
    </Typography>
    <Card>
      <CardContent sx={{ py: 8, textAlign: 'center' }}>
        <Construction sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.4 }} />
        <Typography variant="h6" color="text.secondary" fontWeight={500}>
          Coming soon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          This page is a placeholder in the sample app.
        </Typography>
      </CardContent>
    </Card>
  </Box>
)

export default PlaceholderPage
