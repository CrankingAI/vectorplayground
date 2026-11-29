import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  Typography,
  Link,
} from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import SpellcheckIcon from '@mui/icons-material/Spellcheck';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useHealthStatus } from '../hooks/useHealthStatus';
import { DevpLabsLine } from './DevpLabsLine';

const navItems = [
  { label: 'Playground', path: '/', icon: <ScienceIcon /> },
  { label: 'Confusables', path: '/confusables', icon: <SpellcheckIcon /> },
  { label: 'Learn', path: '/learn', icon: <SchoolIcon /> },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isHealthy, isLoading, version } = useHealthStatus();

  const tabIndex = navItems.findIndex((item) => item.path === location.pathname);
  const value: number | false = tabIndex >= 0 ? tabIndex : false;

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    navigate(navItems[newValue].path);
  };

  const renderHealthStatus = () => {
    if (isLoading) {
      return (
        <Chip
          icon={<CircularProgress size={14} color="inherit" />}
          label="Checking..."
          size="small"
          variant="outlined"
        />
      );
    }

    if (!isHealthy) {
      return (
        <Chip
          icon={<ErrorIcon />}
          label="API Offline"
          size="small"
          color="error"
        />
      );
    }

    return (
      <Chip
        icon={<CheckCircleIcon />}
        label={version ? `API v${version}` : 'API Online'}
        size="small"
        color="success"
        variant="outlined"
      />
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" color="transparent" elevation={0}
        sx={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <Toolbar>
          <Typography variant="h5" component="div"
            sx={{ mr: 4, cursor: 'pointer', color: 'primary.main' }}
            onClick={() => navigate('/')}>
            Vector Playground
          </Typography>
          <Tabs value={value} onChange={handleTabChange}
            textColor="primary" indicatorColor="primary"
            sx={{ flexGrow: 1 }}>
            {navItems.map((item) => (
              <Tab key={item.path} icon={item.icon} label={item.label}
                iconPosition="start" sx={{ minHeight: 64 }} />
            ))}
          </Tabs>
          {renderHealthStatus()}
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ flex: 1, py: 4 }}>
        <Outlet />
      </Container>

      <Box component="footer"
        sx={{
          py: 2,
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          // The Labs line (agent-kit docs/labs-badge.md): one centred row that
          // wraps, the badge centred against the words, which take the
          // footer's muted body2 style. The badge itself gets no CSS.
          '& .devp-labs-line': {
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            m: 0,
            mt: 1.5,
            typography: 'body2',
            color: 'text.secondary',
          },
          '& .devp-labs-line > a:not(.devp-labs-badge)': { color: 'text.secondary' },
        }}>
        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1.5} useFlexGap flexWrap="wrap">
          <Link href="https://devpartners.com/labs" target="_blank" rel="noopener" aria-label="DevPartners Labs">
            <Box
              component="img"
              src="/crankingai-logo.svg"
              alt=""
              sx={{ height: 28, verticalAlign: 'middle' }}
            />
          </Link>
          <Link
            component="button"
            type="button"
            onClick={() => navigate('/origins')}
            sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            <Typography variant="body2">Origins</Typography>
          </Link>
          <Link
            href="https://github.com/CrankingAI/vectorplayground"
            target="_blank"
            rel="noopener"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}
          >
            <GitHubIcon fontSize="small" />
            <Typography variant="body2">Source</Typography>
          </Link>
        </Stack>
        <DevpLabsLine />
      </Box>
    </Box>
  );
}
