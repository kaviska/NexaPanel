import React, { useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Divider,
  Switch,
  FormControlLabel,
  Avatar,
  Stack,
  Alert,
} from '@mui/material'
import { Save, PhotoCamera } from '@mui/icons-material'

const SettingsPage: React.FC = () => {
  const [saved, setSaved] = useState(false)
  const [notifications, setNotifications] = useState({ email: true, push: false, weekly: true })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your account preferences.
        </Typography>
      </Box>

      {saved && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Settings saved successfully.
        </Alert>
      )}

      <Stack spacing={3} sx={{ maxWidth: 680 }}>
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
              Profile
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Avatar
                sx={{
                  width: 72,
                  height: 72,
                  background: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                KD
              </Avatar>
              <Box>
                <Button variant="outlined" size="small" startIcon={<PhotoCamera />}>
                  Change photo
                </Button>
                <Typography variant="caption" sx={{ display: 'block', mt: 0.5 }} color="text.secondary">
                  JPG, PNG up to 2MB
                </Typography>
              </Box>
            </Box>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField label="First name" defaultValue="Kaviska" fullWidth size="small" />
                <TextField label="Last name" defaultValue="Dev" fullWidth size="small" />
              </Box>
              <TextField label="Email" defaultValue="kaviska525@gmail.com" fullWidth size="small" />
              <TextField label="Job title" defaultValue="Frontend Developer" fullWidth size="small" />
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
              Notifications
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={1}>
              {([
                { key: 'email', label: 'Email notifications', desc: 'Receive updates via email' },
                { key: 'push', label: 'Push notifications', desc: 'Browser push notifications' },
                { key: 'weekly', label: 'Weekly digest', desc: 'Summary email every Monday' },
              ] as const).map((item, i, arr) => (
                <React.Fragment key={item.key}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={notifications[item.key]}
                        onChange={(e) =>
                          setNotifications((p) => ({ ...p, [item.key]: e.target.checked }))
                        }
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {item.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.desc}
                        </Typography>
                      </Box>
                    }
                  />
                  {i < arr.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Box>
          <Button variant="contained" startIcon={<Save />} onClick={handleSave} disableElevation>
            Save changes
          </Button>
        </Box>
      </Stack>
    </Box>
  )
}

export default SettingsPage
