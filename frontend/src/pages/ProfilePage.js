import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Button,
  TextField,
  Box,
} from "@mui/material";

import {
  Edit as EditIcon,
  Memory as MemoryIcon,
  Chat as ChatIcon,
  TrendingUp as TrendingUpIcon,
  Favorite as FavoriteIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  PhotoCamera as PhotoCameraIcon,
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
} from "@mui/icons-material";

import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AvatarSelector from "../components/Common/AvatarSelector";

const navyBlue = "#0d1b2a";
const lightGray = "#f5f7fa";

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [avatarSelectorOpen, setAvatarSelectorOpen] = useState(false);
  const [userAvatar, setUserAvatar] = useState(() => {
    const saved = localStorage.getItem("userAvatar");
    return saved
      ? JSON.parse(saved)
      : { id: "person", label: "Person", color: "#4285f4" };
  });
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
  });

  // Avatar icon mapping
  const getAvatarIcon = (avatarId) => {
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
    return <IconComponent />;
  };

  const stats = [
    { label: "Memories", value: 0, icon: <MemoryIcon /> },
    { label: "Chats", value: 0, icon: <ChatIcon /> },
    { label: "Active Days", value: 0, icon: <TrendingUpIcon /> },
    { label: "Favorites", value: 0, icon: <FavoriteIcon /> },
  ];

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    toast.success(t("loggedOutSuccessfully"));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card
        sx={{
          p: 3,
          backgroundColor: "white",
          border: `1px solid ${lightGray}`,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <Box sx={{ position: "relative", display: "inline-block" }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: userAvatar.color || navyBlue,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                    filter: "brightness(1.1)",
                  },
                }}
                onClick={() => setAvatarSelectorOpen(true)}
              >
                {getAvatarIcon(userAvatar.id)}
              </Avatar>
              <Button
                size="small"
                onClick={() => setAvatarSelectorOpen(true)}
                sx={{
                  position: "absolute",
                  bottom: -5,
                  right: -5,
                  minWidth: 24,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  bgcolor: navyBlue,
                  color: "white",
                  "&:hover": {
                    bgcolor: navyBlue,
                    filter: "brightness(1.2)",
                  },
                }}
              >
                <PhotoCameraIcon sx={{ fontSize: 14 }} />
              </Button>
            </Box>
          </Grid>
          <Grid item xs>
            <Typography variant="h5" sx={{ color: navyBlue }}>
              {formData.name || "User Name"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formData.email || "user@example.com"}
            </Typography>
            <Box sx={{ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Button
                onClick={() => {
                  if (isEditing) handleSave();
                  else setIsEditing(true);
                }}
                variant="outlined"
                startIcon={<EditIcon />}
                sx={{
                  textTransform: "none",
                  color: navyBlue,
                  borderColor: navyBlue,
                }}
              >
                {isEditing ? "Save" : "Edit Profile"}
              </Button>
              <Button
                onClick={handleLogout}
                variant="outlined"
                startIcon={<LogoutIcon />}
                color="error"
                sx={{
                  textTransform: "none",
                }}
              >
                Logout
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* Stats Grid with zero values */}
      <Grid container spacing={2} mt={2}>
        {stats.map((stat) => (
          <Grid item xs={6} sm={3} key={stat.label}>
            <Card sx={{ p: 2, textAlign: "center", backgroundColor: "white" }}>
              <Avatar sx={{ bgcolor: navyBlue, mx: "auto", mb: 1 }}>
                {stat.icon}
              </Avatar>
              <Typography variant="h6" sx={{ color: navyBlue }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Editable Fields */}
      <Card sx={{ p: 3, mt: 3, backgroundColor: "white" }}>
        <Typography variant="h6" sx={{ mb: 2, color: navyBlue }}>
          Profile Details
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              fullWidth
              disabled={!isEditing}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              fullWidth
              disabled
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              fullWidth
              disabled={!isEditing}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Bio"
              value={formData.bio}
              onChange={(e) =>
                setFormData({ ...formData, bio: e.target.value })
              }
              fullWidth
              multiline
              rows={3}
              disabled={!isEditing}
              variant="outlined"
            />
          </Grid>
        </Grid>
        {isEditing && (
          <Box mt={2} display="flex" gap={2}>
            <Button
              variant="contained"
              onClick={handleSave}
              sx={{ backgroundColor: navyBlue }}
            >
              Save
            </Button>
            <Button variant="outlined" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </Box>
        )}
      </Card>

      {/* Avatar Selector Dialog */}
      <AvatarSelector
        open={avatarSelectorOpen}
        onClose={() => setAvatarSelectorOpen(false)}
        onSelect={(avatar) => {
          setUserAvatar(avatar);
          localStorage.setItem("userAvatar", JSON.stringify(avatar));
          toast.success(`Avatar changed to ${avatar.label}`);
        }}
        currentAvatar={userAvatar.id}
      />
    </Container>
  );
};

export default ProfilePage;
