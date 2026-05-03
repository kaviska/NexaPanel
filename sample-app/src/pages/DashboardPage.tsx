import React from 'react'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material'
import {
  TrendingUp,
  People,
  ShoppingCart,
  AttachMoney,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material'

interface StatCardProps {
  title: string
  value: string
  change: string
  positive: boolean
  icon: React.ReactNode
  color: string
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, positive, icon, color }) => (
  <Card>
    <CardContent sx={{ p: 2.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }} gutterBottom>
            {title}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {value}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            {positive ? (
              <ArrowUpward sx={{ fontSize: 14, color: 'success.main' }} />
            ) : (
              <ArrowDownward sx={{ fontSize: 14, color: 'error.main' }} />
            )}
            <Typography
              variant="caption"
              sx={{ fontWeight: 600, color: positive ? 'success.main' : 'error.main' }}
            >
              {change}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              vs last month
            </Typography>
          </Box>
        </Box>
        <Avatar sx={{ bgcolor: color, width: 44, height: 44 }}>{icon}</Avatar>
      </Box>
    </CardContent>
  </Card>
)

const stats = [
  { title: 'Total Revenue', value: '$48,295', change: '+12.5%', positive: true, icon: <AttachMoney />, color: 'rgba(99,102,241,0.15)' },
  { title: 'Active Users', value: '3,842', change: '+8.2%', positive: true, icon: <People />, color: 'rgba(14,165,233,0.15)' },
  { title: 'New Orders', value: '1,294', change: '-3.1%', positive: false, icon: <ShoppingCart />, color: 'rgba(245,158,11,0.15)' },
  { title: 'Growth Rate', value: '24.8%', change: '+4.6%', positive: true, icon: <TrendingUp />, color: 'rgba(16,185,129,0.15)' },
]

const recentActivity = [
  { name: 'Alice Johnson', action: 'Placed a new order', time: '2 min ago', avatar: 'AJ', color: '#6366f1' },
  { name: 'Bob Martinez', action: 'Updated their profile', time: '15 min ago', avatar: 'BM', color: '#0ea5e9' },
  { name: 'Carol White', action: 'Submitted a support ticket', time: '1 hr ago', avatar: 'CW', color: '#f59e0b' },
  { name: 'David Lee', action: 'Completed onboarding', time: '3 hr ago', avatar: 'DL', color: '#10b981' },
  { name: 'Emma Davis', action: 'Upgraded to Pro plan', time: '5 hr ago', avatar: 'ED', color: '#8b5cf6' },
]

const topPages = [
  { page: '/dashboard', views: 4820, pct: 82 },
  { page: '/products', views: 3241, pct: 55 },
  { page: '/users', views: 2104, pct: 36 },
  { page: '/settings', views: 980, pct: 17 },
  { page: '/analytics', views: 640, pct: 11 },
]

const DashboardPage: React.FC = () => (
  <Box>
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Welcome back! Here's what's happening today.
      </Typography>
    </Box>

    <Grid container spacing={2.5} sx={{ mb: 3 }}>
      {stats.map((s) => (
        <Grid key={s.title} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard {...s} />
        </Grid>
      ))}
    </Grid>

    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, md: 7 }}>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Recent Activity
              </Typography>
              <Chip label="Today" size="small" />
            </Box>
            <Divider sx={{ mb: 1 }} />
            <List disablePadding>
              {recentActivity.map((item, i) => (
                <React.Fragment key={item.name}>
                  <ListItem disablePadding sx={{ py: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: item.color, width: 36, height: 36, fontSize: 12, fontWeight: 700 }}>
                        {item.avatar}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.name}
                      secondary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="caption" color="text.secondary">{item.action}</Typography>
                          <Typography variant="caption" color="text.secondary">{item.time}</Typography>
                        </Box>
                      }
                      slotProps={{ primary: { sx: { fontWeight: 500, fontSize: 14 } } }}
                    />
                  </ListItem>
                  {i < recentActivity.length - 1 && <Divider component="li" />}
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, md: 5 }}>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
              Top Pages
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {topPages.map((p) => (
                <Box key={p.page}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
                      {p.page}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {p.views.toLocaleString()}
                    </Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={p.pct} sx={{ height: 5, borderRadius: 3 }} />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  </Box>
)

export default DashboardPage
