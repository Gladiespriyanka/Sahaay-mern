import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const LanguageContext = createContext();

// Language translations
const translations = {
  English: {
    // Navigation
    home: "Home",
    memories: "Memories",
    chat: "Chat",
    profile: "Profile",

    // HomePage
    goodMorning: "Good Morning",
    goodAfternoon: "Good Afternoon",
    goodEvening: "Good Evening",
    welcome: "Welcome",
    exploreFeatures: "Explore Features",
    quickActions: "Quick Actions",
    addMemory: "Add Memory",
    startChat: "Start Chat",
    viewMemories: "View Memories",
    clickToChangeAvatar: "Click to change avatar",

    // Stats
    totalMemories: "Total Memories",
    activeSessions: "Active Sessions",
    daysActive: "Days Active",
    insightsGenerated: "Insights Generated",
    startAddingMemories: "Start adding memories",
    beginYourFirstChat: "Begin your first chat",
    startYourJourney: "Start your journey",
    discoverInsights: "Discover insights",

    // Features
    timeCapsule: "Time Capsule",
    timeCapsuleDesc: "Leave messages for your future self",
    healingMode: "Healing Mode",
    healingModeDesc: "Soothing playback of positive memories",
    memoryTree: "Memory Tree",
    memoryTreeDesc: "Visual exploration of memory connections",
    emotionalCompass: "Emotional Compass",
    emotionalCompassDesc: "Track emotional patterns over time",
    sharedStories: "Shared Stories",
    sharedStoriesDesc: "Combine family voices into shared narratives",
    memoryTimeline: "Memory Timeline",
    memoryTimelineDesc: "Revisit memories from past years",
    explore: "Explore",

    // Profile
    editProfile: "Edit Profile",
    logout: "Logout",
    profileDetails: "Profile Details",
    name: "Name",
    email: "Email",
    phone: "Phone",
    bio: "Bio",
    save: "Save",
    cancel: "Cancel",
    chooseYourAvatar: "Choose Your Avatar",
    selectAvatar: "Select Avatar",

    // Authentication
    login: "Login",
    register: "Register",
    password: "Password",
    confirmPassword: "Confirm Password",

    // Memory pages
    createMemory: "Create Memory",
    title: "Title",
    description: "Description",

    // Language selection
    selectLanguage: "Select Language",
    search: "Search",

    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",

    // Toast messages
    avatarChanged: "Avatar changed to",
    loggedOutSuccessfully: "Logged out successfully!",
    profileUpdatedSuccessfully: "Profile updated successfully!",
  },

  हिंदी: {
    // Navigation
    home: "होम",
    memories: "यादें",
    chat: "चैट",
    profile: "प्रोफ़ाइल",

    // HomePage
    goodMorning: "सुप्रभात",
    goodAfternoon: "शुभ दोपहर",
    goodEvening: "शुभ संध्या",
    welcome: "स्वागत है",
    exploreFeatures: "सुविधाओं का अन्वेषण करें",
    quickActions: "त्वरित क्रियाएं",
    addMemory: "याद जोड़ें",
    startChat: "चैट शुरू करें",
    viewMemories: "यादें देखें",
    clickToChangeAvatar: "अवतार बदलने के लिए क्लिक करें",

    // Stats
    totalMemories: "कुल यादें",
    activeSessions: "सक्रिय सत्र",
    daysActive: "सक्रिय दिन",
    insightsGenerated: "उत्पन्न अंतर्दृष्टि",
    startAddingMemories: "यादें जोड़ना शुरू करें",
    beginYourFirstChat: "अपनी पहली चैट शुरू करें",
    startYourJourney: "अपनी यात्रा शुरू करें",
    discoverInsights: "अंतर्दृष्टि खोजें",

    // Features
    timeCapsule: "समय कैप्सूल",
    timeCapsuleDesc: "अपने भविष्य के लिए संदेश छोड़ें",
    healingMode: "चिकित्सा मोड",
    healingModeDesc: "सकारात्मक यादों का सुखदायक प्लेबैक",
    memoryTree: "मेमोरी ट्री",
    memoryTreeDesc: "मेमोरी कनेक्शन का दृश्य अन्वेषण",
    emotionalCompass: "भावनात्मक कम्पास",
    emotionalCompassDesc: "समय के साथ भावनात्मक पैटर्न को ट्रैक करें",
    sharedStories: "साझा कहानियां",
    sharedStoriesDesc: "पारिवारिक आवाजों को साझा कथाओं में मिलाएं",
    memoryTimeline: "मेमोरी टाइमलाइन",
    memoryTimelineDesc: "पिछले वर्षों की यादों को फिर से देखें",
    explore: "अन्वेषण करें",

    // Profile
    editProfile: "प्रोफ़ाइल संपादित करें",
    logout: "लॉग आउट",
    profileDetails: "प्रोफ़ाइल विवरण",
    name: "नाम",
    email: "ईमेल",
    phone: "फ़ोन",
    bio: "बायो",
    save: "सेव करें",
    cancel: "रद्द करें",
    chooseYourAvatar: "अपना अवतार चुनें",
    selectAvatar: "अवतार चुनें",

    // Authentication
    login: "लॉगिन",
    register: "पंजीकरण",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",

    // Memory pages
    createMemory: "याद बनाएं",
    title: "शीर्षक",
    description: "विवरण",

    // Language selection
    selectLanguage: "भाषा चुनें",
    search: "खोजें",

    // Common
    loading: "लोड हो रहा है...",
    error: "त्रुटि",
    success: "सफलता",

    // Toast messages
    avatarChanged: "अवतार बदल गया",
    loggedOutSuccessfully: "सफलतापूर्वक लॉग आउट हो गए!",
    profileUpdatedSuccessfully: "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गया!",
  },

  Español: {
    // Navigation
    home: "Inicio",
    memories: "Recuerdos",
    chat: "Chat",
    profile: "Perfil",

    // HomePage
    goodMorning: "Buenos Días",
    goodAfternoon: "Buenas Tardes",
    goodEvening: "Buenas Noches",
    welcome: "Bienvenido",
    exploreFeatures: "Explorar Características",
    quickActions: "Acciones Rápidas",
    addMemory: "Agregar Recuerdo",
    startChat: "Iniciar Chat",
    viewMemories: "Ver Recuerdos",
    clickToChangeAvatar: "Haz clic para cambiar avatar",

    // Stats
    totalMemories: "Total de Recuerdos",
    activeSessions: "Sesiones Activas",
    daysActive: "Días Activos",
    insightsGenerated: "Perspectivas Generadas",
    startAddingMemories: "Comienza a agregar recuerdos",
    beginYourFirstChat: "Comienza tu primer chat",
    startYourJourney: "Comienza tu viaje",
    discoverInsights: "Descubrir perspectivas",

    // Features
    timeCapsule: "Cápsula del Tiempo",
    timeCapsuleDesc: "Deja mensajes para tu yo futuro",
    healingMode: "Modo de Sanación",
    healingModeDesc: "Reproducción relajante de recuerdos positivos",
    memoryTree: "Árbol de Memoria",
    memoryTreeDesc: "Exploración visual de conexiones de memoria",
    emotionalCompass: "Brújula Emocional",
    emotionalCompassDesc: "Rastrea patrones emocionales a lo largo del tiempo",
    sharedStories: "Historias Compartidas",
    sharedStoriesDesc: "Combina voces familiares en narrativas compartidas",
    memoryTimeline: "Línea de Tiempo de Memoria",
    memoryTimelineDesc: "Revive recuerdos de años pasados",
    explore: "Explorar",

    // Profile
    editProfile: "Editar Perfil",
    logout: "Cerrar Sesión",
    profileDetails: "Detalles del Perfil",
    name: "Nombre",
    email: "Correo",
    phone: "Teléfono",
    bio: "Biografía",
    save: "Guardar",
    cancel: "Cancelar",
    chooseYourAvatar: "Elige tu Avatar",
    selectAvatar: "Seleccionar Avatar",

    // Authentication
    login: "Iniciar Sesión",
    register: "Registrarse",
    password: "Contraseña",
    confirmPassword: "Confirmar Contraseña",

    // Memory pages
    createMemory: "Crear Recuerdo",
    title: "Título",
    description: "Descripción",

    // Language selection
    selectLanguage: "Seleccionar Idioma",
    search: "Buscar",

    // Common
    loading: "Cargando...",
    error: "Error",
    success: "Éxito",

    // Toast messages
    avatarChanged: "Avatar cambiado a",
    loggedOutSuccessfully: "¡Sesión cerrada exitosamente!",
    profileUpdatedSuccessfully: "¡Perfil actualizado exitosamente!",
  },
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    return localStorage.getItem("selectedLanguage") || "English";
  });

  useEffect(() => {
    localStorage.setItem("selectedLanguage", currentLanguage);
  }, [currentLanguage]);

  const t = (key) => {
    return (
      translations[currentLanguage]?.[key] || translations.English[key] || key
    );
  };

  const changeLanguage = (language) => {
    setCurrentLanguage(language);
    toast.success(`Language changed to ${language}`);
  };

  const getSupportedLanguages = () => {
    return Object.keys(translations);
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        changeLanguage,
        t,
        getSupportedLanguages,
        translations: translations[currentLanguage] || translations.English,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
