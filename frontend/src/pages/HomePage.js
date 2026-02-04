import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Button,
  Chip,
  Paper,
  Tooltip,
} from '@mui/material';
import {
  Memory as MemoryIcon,
  Chat as ChatIcon,
  TrendingUp as TrendingUpIcon,
  AccessTime as TimeIcon,
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  Psychology as PsychologyIcon,
  Today as TodayIcon,
  AccountTree as TreeIcon,
  Schedule as ScheduleIcon,
  VoiceChat as VoiceIcon,
  Healing as HealingIcon,
  Timeline as TimelineIcon,
  SentimentSatisfied as CompassIcon,
  Person as PersonIcon,
  Elderly as ElderlyIcon,
  Face as FaceIcon,
  AccountCircle as AccountIcon,
  SentimentSatisfied as HappyIcon,
  Psychology as BrainIcon,
  Favorite as HeartIcon,
  Star as StarIcon,
  Lightbulb as IdeaIcon,
  Nature as NatureIcon,
  Pets as PetsIcon,
  MusicNote as MusicIcon,
  Book as BookIcon,
  Coffee as CoffeeIcon,
  Home as HomeIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Flight as TravelIcon,
  Camera as CameraIcon,
  Brush as ArtIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'react-toastify';
import AvatarSelector from '../components/Common/AvatarSelector';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [avatarSelectorOpen, setAvatarSelectorOpen] = useState(false);
  const [userAvatar, setUserAvatar] = useState(() => {
    const saved = localStorage.getItem('userAvatar');
    return saved
      ? JSON.parse(saved)
      : { id: 'person', label: 'Person', color: '#4285f4' };
  });

  // Avatar icon mapping
  const getAvatarIcon = avatarId => {
    const iconMap = {
      person: PersonIcon,
      elderly: ElderlyIcon,
      face: FaceIcon,
      account: AccountIcon,
      happy: HappyIcon,
      brain: BrainIcon,
      heart: HeartIcon,
      star: StarIcon,
      idea: IdeaIcon,
      nature: NatureIcon,
      pets: PetsIcon,
      music: MusicIcon,
      book: BookIcon,
      coffee: CoffeeIcon,
      home: HomeIcon,
      school: SchoolIcon,
      work: WorkIcon,
      travel: TravelIcon,
      camera: CameraIcon,
      art: ArtIcon,
    };
    const IconComponent = iconMap[avatarId] || PersonIcon;
    return <IconComponent sx={{ fontSize: '2.5rem' }} />;
  };

  const handleStatsClick = stat => {
    toast.success(`${stat.label}: ${stat.value} - ${stat.trend}`, {
      position: 'bottom-center',
      autoClose: 2000,
    });

    switch (stat.label) {
      case 'Total Memories':
        navigate('/memories');
        break;
      case 'Active Sessions':
        navigate('/chat');
        break;
      case 'Days Active':
        toast.info('Start your memory journey today!', { autoClose: 2000 });
        break;
      case 'Insights Generated':
        navigate('/insights');
        break;
      default:
        break;
    }
  };

  const handleFeatureClick = feature => {
    toast.info(`Opening ${feature.title}...`, {
      autoClose: 1500,
    });
    navigate(feature.path);
  };

  const stats = useMemo(
    () => [
      {
        label: t('totalMemories'),
        value: 0,
        icon: <MemoryIcon />,
        color: '#2E3A59',
        trend: t('startAddingMemories'),
      },
      {
        label: t('activeSessions'),
        value: 0,
        icon: <ChatIcon />,
        color: '#8B5A3C',
        trend: t('beginYourFirstChat'),
      },
      {
        label: t('daysActive'),
        value: 0,
        icon: <TrendingUpIcon />,
        color: '#4A6741',
        trend: t('startYourJourney'),
      },
      {
        label: t('insightsGenerated'),
        value: 0,
        icon: <PsychologyIcon />,
        color: '#2980B9',
        trend: t('discoverInsights'),
      },
    ],
    [t]
  );

  const features = useMemo(
    () => [
      {
        title: t('timeCapsule'),
        description: t('timeCapsuleDesc'),
        icon: <ScheduleIcon />,
        color: '#2E3A59',
        path: '/time-capsule',
      },
      {
        title: t('healingMode'),
        description: t('healingModeDesc'),
        icon: <HealingIcon />,
        color: '#4A6741',
        path: '/healing',
      },
      {
        title: t('memoryTree'),
        description: t('memoryTreeDesc'),
        icon: <TreeIcon />,
        color: '#8B5A3C',
        path: '/memory-tree',
      },
      {
        title: t('emotionalCompass'),
        description: t('emotionalCompassDesc'),
        icon: <CompassIcon />,
        color: '#2980B9',
        path: '/emotional-compass',
      },
      {
        title: t('sharedStories'),
        description: t('sharedStoriesDesc'),
        icon: <VoiceIcon />,
        color: '#2980B9',
        path: '/shared-stories',
      },
      {
        title: t('memoryTimeline'),
        description: t('memoryTimelineDesc'),
        icon: <TimelineIcon />,
        color: '#8B5A3C',
        path: '/memory-timeline',
      },
    ],
    [t]
  );

  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('goodMorning');
    if (hour < 17) return t('goodAfternoon');
    if (hour < 21) return t('goodEvening');
    return t('goodEvening');
  };

  const CardMotion = React.memo(({ children, delay = 0, id }) => (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.div>
  ));
  CardMotion.displayName = 'CardMotion';

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Welcome Header */}
      <CardMotion id="welcome-header">
        <Paper
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(135deg, #2E3A59 0%, #4A5B7C 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              opacity: 0.6,
            }}
          />

          <Grid container alignItems="center" spacing={3}>
            <Grid item xs={12} md={8}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                {getCurrentGreeting()}, {user?.name || t('welcome')}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip
                  icon={<TodayIcon />}
                  label={new Date().toLocaleDateString()}
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.3)',
                    color: 'white',
                    fontWeight: 600,
                    textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                  }}
                />
                <Chip
                  icon={<TimeIcon />}
                  label={new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.3)',
                    color: 'white',
                    fontWeight: 600,
                    textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                  }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
              <Avatar
                onClick={() => setAvatarSelectorOpen(true)}
                sx={{
                  width: 80,
                  height: 80,
                  margin: '0 auto',
                  backgroundColor: userAvatar.color || '#4285f4',
                  color: 'white',
                  fontSize: '2rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: userAvatar.color || '#4285f4',
                    transform: 'scale(1.05)',
                    filter: 'brightness(1.1)',
                  },
                }}
              >
                {getAvatarIcon(userAvatar.id)}
              </Avatar>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 1,
                  color: 'rgba(255, 255, 255, 0.8)',
                  cursor: 'pointer',
                }}
                onClick={() => setAvatarSelectorOpen(true)}
              >
                {t('clickToChangeAvatar')}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </CardMotion>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <CardMotion delay={index * 0.1}>
              <Tooltip
                title={`View ${stat.label.toLowerCase()}`}
                placement="top"
              >
                <Card
                  onClick={() => handleStatsClick(stat)}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 25px ${stat.color}30`,
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      margin: '0 auto',
                      mb: 2,
                      backgroundColor: `${stat.color}15`,
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Avatar>

                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 700, color: stat.color, mb: 1 }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mb: 1, fontWeight: 500 }}
                  >
                    {stat.label}
                  </Typography>

                  <Chip
                    label={stat.trend}
                    size="small"
                    sx={{
                      backgroundColor: `${stat.color}10`,
                      color: stat.color,
                      fontWeight: 500,
                    }}
                  />
                </Card>
              </Tooltip>
            </CardMotion>
          </Grid>
        ))}
      </Grid>

      {/* Features Grid */}
      <CardMotion delay={0.4}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, mb: 3, color: '#2E3A59' }}
        >
          {t('exploreFeatures')}
        </Typography>
      </CardMotion>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} key={feature.title}>
            <CardMotion delay={(index + 4) * 0.1}>
              <Card
                onClick={() => handleFeatureClick(feature)}
                sx={{
                  p: 3,
                  height: '100%',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 25px ${feature.color}30`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      backgroundColor: `${feature.color}15`,
                      color: feature.color,
                      mr: 2,
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, color: feature.color }}
                    >
                      {feature.title}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  {feature.description}
                </Typography>

                <Button
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    color: feature.color,
                    textTransform: 'none',
                    fontWeight: 500,
                  }}
                >
                  {t('explore')}
                </Button>
              </Card>
            </CardMotion>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <CardMotion delay={1.0}>
        <Paper sx={{ p: 3 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, mb: 3, color: '#2E3A59' }}
          >
            {t('quickActions')}
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => navigate('/memories/new')}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                {t('addMemory')}
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<ChatIcon />}
                onClick={() => navigate('/chat')}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                {t('startChat')}
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<MemoryIcon />}
                onClick={() => navigate('/memories')}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                {t('viewMemories')}
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<PersonIcon />}
                onClick={() => navigate('/profile')}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 500,
                }}
              >
                {t('profile')}
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </CardMotion>

      {/* Avatar Selector Dialog */}
      <AvatarSelector
        open={avatarSelectorOpen}
        onClose={() => setAvatarSelectorOpen(false)}
        onSelect={avatar => {
          setUserAvatar(avatar);
          localStorage.setItem('userAvatar', JSON.stringify(avatar));
          toast.success(`${t('avatarChanged')} ${avatar.label}`);
        }}
        currentAvatar={userAvatar.id}
      />
    </Container>
  );
};

export default HomePage;
