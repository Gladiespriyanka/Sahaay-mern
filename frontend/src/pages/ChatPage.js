// Inside ChatPage.js or any React component
/*import React from "react";

const ChatPage = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Sahaay Chat Assistant</h2>
      <iframe
        src="https://app.agentx.so/shared-chat/?agent=68775e20ae91f4505d9ecb71"
        width="100%"
        height="600"
        style={{ border: "1px solid #ccc", borderRadius: "12px" }}
        title="Sahaay Chat"
      />
    </div>
  );
};

export default ChatPage; */

//***************************************mansi chesna bot**********************************************
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import {
  Box,
  TextField,
  IconButton,
  Typography,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  Tooltip,
  Paper,
  CircularProgress,
  Divider,
} from '@mui/material';
import {
  Send as SendIcon,
  Mic as MicIcon,
  MicOff as MicOffIcon,
  VolumeUp as VolumeUpIcon,
  VolumeOff as VolumeOffIcon,
  Memory as MemoryIcon,
  Image as ImageIcon,
  DeleteForever as DeleteForeverIcon,
  Stop as StopIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

const ChatPage = () => {
  const { user } = useAuth();
  const userName = user?.name || 'You';
  const userId = user?.id || 'guest';

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [memoriesDialog, setMemoriesDialog] = useState(false);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [currentConversationTopic, setCurrentConversationTopic] =
    useState(null); // New state for tracking topic

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  const [memories, setMemories] = useState(() => {
    try {
      const stored = localStorage.getItem(`sahaay_memories_${userId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to parse memories from localStorage:', error);
      return [];
    }
  });

  // Effect to persist memories to localStorage
  useEffect(() => {
    localStorage.setItem(`sahaay_memories_${userId}`, JSON.stringify(memories));
  }, [memories, userId]);

  // Effect to scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  // Callback for speech synthesis
  const speak = useCallback(
    text => {
      if (!voiceEnabled || !('speechSynthesis' in window)) {
        setIsSpeaking(false);
        return;
      }
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.9;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = event => {
        console.error('Speech synthesis error:', event);
        setIsSpeaking(false);
      };
      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled]
  );

  // Callback to stop ongoing speech
  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Memoized keywords and responses for memory and chat logic
  const memoryKeywords = useMemo(
    () => ({
      // Specific keywords for the "Grandma" conversation flow
      grandma: [
        {
          type: 'image',
          content:
            'https://static.vecteezy.com/system/resources/previews/012/660/217/original/grandma-knitting-sitting-on-sofa-illustration-vector.jpg',
          text_label:
            "Here's a lovely picture of a grandma knitting! That sounds special. Would you like to tell me something more about her? What made you think of her today?",
        },
      ],
      'knitting needles': [
        {
          type: 'text',
          content:
            'Finding old items can certainly bring back memories. What kind of sweaters did she make?',
        },
      ],
      'bright yellow one': [
        {
          type: 'text',
          content:
            'It is common for perspectives to change over time. Yellow can be a vibrant color.',
        },
      ],
      'peaceful smile': [
        {
          type: 'text',
          content:
            'That is a clear image. Her peaceful demeanor and the act of knitting by the window. Did she ever teach you how to knit?',
        },
      ],
      'all the stitches wrong': [
        {
          type: 'text',
          content:
            'That indicates patience and encouragement. Your previous input and this information are being saved. Would you like to talk about another memory, or would you like to view your saved memories?',
        },
      ],
      'like how': [
        {
          type: 'text',
          content:
            "Your conversations are automatically saved in my memory log. You can access them by clicking the 'View Your Memories' icon.",
        },
      ],
      'name it “Nani’s Corner”': [
        {
          type: 'text',
          content:
            "Your memory regarding 'grandma' and related details is already saved. I will associate these details under the topic 'grandma' in your memory log. You can always search for or discuss 'grandma' to recall these points. These memories will be readily available for you.",
        },
      ],

      // Other existing general text keywords
      childhood: [
        { type: 'text', content: 'What games did you play as a child?' },
        { type: 'text', content: 'Tell me about your childhood days.' },
      ],
      school: [
        { type: 'text', content: 'Who was your best friend at school?' },
        { type: 'text', content: 'Do you remember any school trips?' },
      ],
      college: [
        { type: 'text', content: 'Do you remember your favorite professor?' },
        { type: 'text', content: 'What was your major in college?' },
      ],
      rain: [
        { type: 'text', content: 'Did you enjoy rain as a child?' },
        { type: 'text', content: 'Do you have any rainy day memories?' },
      ],
      mother: [
        { type: 'text', content: 'What advice did your mother give you?' },
        { type: 'text', content: 'Tell me about your mother.' },
      ],
      father: [
        { type: 'text', content: 'What lessons did your father teach you?' },
        { type: 'text', content: 'Describe a memory with your father.' },
      ],
      love: [
        { type: 'text', content: 'Tell me about your first love.' },
        { type: 'text', content: 'How do you define love?' },
      ],
      pet: [
        { type: 'text', content: 'Did you have a pet growing up?' },
        { type: 'text', content: "What was your pet's name?" },
      ],
      music: [
        { type: 'text', content: 'Which old song brings back memories?' },
        { type: 'text', content: 'What kind of music did you listen to?' },
      ],
      dance: [
        { type: 'text', content: 'Did you ever dance in a celebration?' },
        { type: 'text', content: 'Do you enjoy dancing?' },
      ],
      wedding: [
        { type: 'text', content: 'Tell me about your wedding.' },
        { type: 'text', content: "What's your favorite wedding memory?" },
      ],
      friend: [
        { type: 'text', content: 'Who is a friend you’ll never forget?' },
        { type: 'text', content: 'Tell me about a memorable friend.' },
      ],
      food: [
        { type: 'text', content: 'What’s your comfort food?' },
        { type: 'text', content: 'Do you have a favorite childhood meal?' },
      ],
      chai: [
        { type: 'text', content: 'What’s your favorite memory with chai?' },
        { type: 'text', content: 'How do you like your chai?' },
      ],
      teacher: [
        { type: 'text', content: 'Who inspired you in school?' },
        { type: 'text', content: 'Do you remember a favorite teacher?' },
      ],
      story: [
        { type: 'text', content: 'What bedtime stories do you remember?' },
        { type: 'text', content: 'Did you love listening to stories?' },
      ],
      vacation: [
        { type: 'text', content: 'Where did you travel as a child?' },
        { type: 'text', content: 'Tell me about your best vacation.' },
      ],
      train: [
        { type: 'text', content: 'Your first train ride must have been fun!' },
        { type: 'text', content: 'Do you enjoy train journeys?' },
      ],
      movie: [
        { type: 'text', content: 'Which film makes you nostalgic?' },
        {
          type: 'text',
          content: "What's a movie that holds special memories for you?",
        },
      ],
      sweets: [
        { type: 'text', content: 'Which sweet reminds you of festivals?' },
        { type: 'text', content: 'Do you have a favorite sweet?' },
      ],
      river: [
        { type: 'text', content: 'Did you bathe in rivers as a child?' },
        { type: 'text', content: 'Any memories near a river?' },
      ],
      temple: [
        { type: 'text', content: 'Did you visit temples with family?' },
        { type: 'text', content: 'Describe a peaceful memory at a temple.' },
      ],
      stars: [
        { type: 'text', content: 'Did you stargaze as a kid?' },
        {
          type: 'text',
          content: 'Do you remember any special nights looking at stars?',
        },
      ],
      garden: [
        { type: 'text', content: 'What did you grow in your garden?' },
        { type: 'text', content: 'Do you have any gardening memories?' },
      ],
      radio: [
        { type: 'text', content: 'Which radio show was your favorite?' },
        { type: 'text', content: 'Did you listen to the radio often?' },
      ],
      bicycle: [
        { type: 'text', content: 'Did you enjoy learning to ride a bike?' },
        { type: 'text', content: 'Tell me about your first bicycle.' },
      ],
      letter: [
        { type: 'text', content: 'Did you ever write love letters?' },
        {
          type: 'text',
          content: 'Do you remember receiving any special letters?',
        },
      ],
      lantern: [
        { type: 'text', content: 'Did you light lanterns during Diwali?' },
        { type: 'text', content: 'What do you remember about lanterns?' },
      ],
      fair: [
        { type: 'text', content: 'Tell me about a village fair memory.' },
        { type: 'text', content: 'Did you go to fairs as a child?' },
      ],
      poetry: [
        { type: 'text', content: 'Do you remember writing poems?' },
        { type: 'text', content: 'Do you enjoy poetry?' },
      ],
      embroidery: [
        { type: 'text', content: 'Did you stitch or do crafts?' },
        { type: 'text', content: 'Tell me about a craft you enjoyed.' },
      ],
      puppet: [
        { type: 'text', content: 'Did you ever watch puppet shows?' },
        { type: 'text', content: 'Do you have memories of puppet shows?' },
      ],
      market: [
        { type: 'text', content: 'What did you buy at local markets?' },
        { type: 'text', content: 'Any interesting market memories?' },
      ],
      library: [
        { type: 'text', content: 'Which books did you read?' },
        { type: 'text', content: 'Tell me about your favorite library.' },
      ],
      sibling: [
        { type: 'text', content: 'What did you and your siblings do for fun?' },
        { type: 'text', content: 'Share a memory with your sibling.' },
      ],
      holi: [
        { type: 'text', content: 'Did you throw colors during Holi?' },
        { type: 'text', content: 'What do you remember about Holi?' },
      ],
      diwali: [
        { type: 'text', content: 'What did you do during Diwali?' },
        { type: 'text', content: 'Tell me about your Diwali celebrations.' },
      ],
      bed: [
        { type: 'text', content: 'Tell me about your childhood bedroom.' },
        {
          type: 'text',
          content: 'What was your favorite spot in your bedroom?',
        },
      ],
      alarm: [
        { type: 'text', content: 'What was your morning routine like?' },
        { type: 'text', content: 'Do you remember your first alarm clock?' },
      ],
      photo: [
        {
          type: 'text',
          content: 'Describe your favorite photo from the past.',
        },
        { type: 'text', content: 'Do you enjoy looking at old photos?' },
      ],
      // Other existing Image keywords
      'childhood adventure': [
        {
          type: 'text',
          content: 'Tell me about an exciting adventure from your childhood!',
        },
        {
          type: 'image',
          content: 'https://picsum.photos/id/240/400/300',
          text_label: 'Imagining a childhood adventure!',
        },
      ],
      'future city': [
        {
          type: 'text',
          content: 'What do you imagine cities will look like in the future?',
        },
        {
          type: 'image',
          content: 'https://picsum.photos/id/242/400/300',
          text_label: "Here's a vision of a future city!",
        },
      ],
      // Placeholders for dynamic responses, actual logic is in generateReply
      'current time': [{ type: 'text', content: '' }],
      'my location': [{ type: 'text', content: '' }],
    }),
    []
  );

  // Function to generate bot replies
  const generateReply = useCallback(
    (input, currentMemories, currentTopic) => {
      const lowerInput = input.toLowerCase();

      // Handle simple greetings first
      const greetings = ['hi', 'hello', 'hey', 'hola', 'namaste'];
      if (
        greetings.some(
          greeting =>
            lowerInput === greeting || lowerInput.startsWith(greeting + ' ')
        )
      ) {
        setCurrentConversationTopic(null); // Reset topic for a new greeting
        return {
          content:
            'Hello there! How can I help you today? Or would you like to talk about a memory?',
          topic: 'greeting',
        };
      }

      // Specific combined check for "current time and my location"
      if (
        lowerInput.includes('current time') &&
        lowerInput.includes('my location')
      ) {
        const now = new Date();
        const timeOptions = {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZoneName: 'short',
        };
        const timeString = now.toLocaleDateString(undefined, timeOptions);
        const locationString = 'Kurnool, Andhra Pradesh, India'; // Hardcoded for this demo
        return {
          content: `Hello! It's currently ${timeString}, and you are in ${locationString}.`,
          topic: 'time and location',
        };
      }

      // Handle "Grandma" conversation flow explicitly based on currentTopic
      if (currentTopic === 'grandma') {
        if (lowerInput.includes('knitting needles')) {
          return {
            content:
              'Finding old items can certainly bring back memories. What kind of sweaters did she make?',
            topic: 'grandma',
          };
        }
        if (lowerInput.includes('bright yellow one')) {
          return {
            content:
              'It is common for perspectives to change over time. Yellow can be a vibrant color.',
            topic: 'grandma',
          };
        }
        if (lowerInput.includes('peaceful smile')) {
          return {
            content:
              'That is a clear image. Her peaceful demeanor and the act of knitting by the window. Did she ever teach you how to knit?',
            topic: 'grandma',
          };
        }
        if (lowerInput.includes('all the stitches wrong')) {
          return {
            content:
              'That indicates patience and encouragement. Your previous input and this information are being saved. Would you like to talk about another memory, or would you like to view your saved memories?',
            topic: 'grandma',
          };
        }
        if (lowerInput.includes('like how')) {
          return {
            content:
              "Your conversations are automatically saved in my memory log. You can access them by clicking the 'View Your Memories' icon.",
            topic: 'grandma',
          };
        }
        if (lowerInput.includes('name it “nani’s corner”')) {
          return {
            content:
              "Your memory regarding 'grandma' and related details is already saved. I will associate these details under the topic 'grandma' in your memory log. You can always search for or discuss 'grandma' to recall these points. These memories will be readily available for you.",
            topic: 'grandma',
          };
        }
      }

      // Prioritize other pre-defined keyword triggers
      for (const [keyword, responses] of Object.entries(memoryKeywords)) {
        if (lowerInput.includes(keyword)) {
          // Individual dynamic response checks (if not caught by combined check above)
          if (keyword === 'current time') {
            const now = new Date();
            const timeOptions = {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZoneName: 'short',
            };
            const timeString = now.toLocaleDateString(undefined, timeOptions);
            return {
              content: `The current time is: ${timeString}.`,
              topic: 'time',
            };
          }

          if (keyword === 'my location') {
            return {
              content: 'You are currently in Kurnool, Andhra Pradesh, India.',
              topic: 'location',
            };
          }

          const chosenResponse =
            responses[Math.floor(Math.random() * responses.length)];
          if (keyword === 'grandma' && chosenResponse.type === 'image') {
            setCurrentConversationTopic('grandma');
            return {
              content: chosenResponse.text_label,
              image: chosenResponse.content,
              topic: keyword,
            };
          } else if (chosenResponse.type === 'image') {
            return {
              content: chosenResponse.text_label,
              image: chosenResponse.content,
              topic: keyword,
            };
          } else if (chosenResponse.type === 'text') {
            setCurrentConversationTopic(keyword);
            return { content: chosenResponse.content, topic: keyword };
          }
          return { content: chosenResponse, topic: keyword };
        }
      }

      // Refined check for existing memories
      let recalledMemory = null;
      for (let i = currentMemories.length - 1; i >= 0; i--) {
        const memory = currentMemories[i];
        const memoryText = memory.text.toLowerCase();
        const memorySummary = memory.summary.toLowerCase();
        const memoryTopic = memory.topic.toLowerCase();

        // Only recall if the input is longer than a greeting and contains a significant part of the memory or its topic
        if (
          lowerInput.length > 5 &&
          (lowerInput.includes(memoryTopic) ||
            (memoryText.length > 10 &&
              lowerInput.includes(
                memoryText.slice(0, Math.min(memoryText.length, 30))
              )) ||
            lowerInput.includes(memorySummary))
        ) {
          recalledMemory = memory;
          break;
        }
      }

      if (recalledMemory) {
        setCurrentConversationTopic(recalledMemory.topic);
        return {
          content: `You once mentioned something about "${recalledMemory.summary}". Has anything changed since then?`,
          topic: recalledMemory.topic,
        };
      }

      // Suggest past topics if there are enough memories and no specific match
      if (currentMemories.length >= 3 && currentTopic === null) {
        const topics = [...new Set(currentMemories.map(m => m.topic))].slice(
          0,
          3
        );
        if (topics.length > 0) {
          return {
            content: `That’s interesting. By the way, we’ve spoken about ${topics.join(', ')} before. Would you like to continue on one of those topics?`,
            topic: 'reflection',
          };
        }
      }

      // Fallback responses if no specific memory or keyword is triggered
      const fallback = [
        'That’s a beautiful thought. Would you like to share more?',
        'I’m here to listen. What else comes to mind?',
        'That sounds meaningful. Go on.',
        'Let’s walk through more of your memories.',
        'Share something that still makes you smile?',
        "I'm here to explore your stories. What's on your mind?",
        'Interesting. Tell me more about that.',
        'What a fascinating perspective! Do you have more thoughts on that?',
      ];

      setCurrentConversationTopic(null);
      return {
        content: fallback[Math.floor(Math.random() * fallback.length)],
        topic: 'general',
      };
    },
    [memoryKeywords, setCurrentConversationTopic]
  );

  // Save a new memory
  const saveMemory = useCallback((text, topic) => {
    const memory = {
      id: Date.now(), // Unique ID for deletion
      topic: topic || 'general',
      text,
      summary: text.slice(0, 70) + (text.length > 70 ? '...' : ''),
      timestamp: Date.now(),
    };
    setMemories(prev => [...prev, memory]);
  }, []);

  // Delete a specific memory
  const deleteMemory = useCallback(id => {
    if (window.confirm('Are you sure you want to delete this memory?')) {
      setMemories(prev => prev.filter(m => m.id !== id));
    }
  }, []);

  // Bring Reference Message from the last memory
  const bringReference = useCallback(() => {
    if (memories.length === 0) {
      const noMemoriesMessage = {
        sender: 'bot',
        text: "I haven't saved any memories yet. Start chatting to create some!",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, noMemoriesMessage]);
      speak(noMemoriesMessage.text);
      return;
    }
    const last = memories[memories.length - 1];
    const message = {
      sender: 'bot',
      text: `📌 Previously, you said: "${last.summary}". Would you like to revisit or add to that?`,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, message]);
    speak(message.text);
    setCurrentConversationTopic(last.topic); // Set the topic to the recalled memory's topic
  }, [memories, speak, setCurrentConversationTopic]);

  // Handle sending a message
  // This useCallback MUST be defined before the useEffect that uses it.
  const handleSend = useCallback(
    (textToSend = inputValue) => {
      if (!textToSend.trim() || isBotTyping) return;

      const userText = textToSend.trim();
      setMessages(prev => [
        ...prev,
        { sender: 'user', text: userText, timestamp: Date.now() },
      ]);
      setInputValue('');
      setIsBotTyping(true);

      // Using setTimeout to simulate bot processing time
      setTimeout(
        () => {
          // Pass currentConversationTopic to generateReply
          const botReply = generateReply(
            userText,
            memories,
            currentConversationTopic
          );
          setMessages(prev => [
            ...prev,
            {
              sender: 'bot',
              text: botReply.content,
              image: botReply.image,
              timestamp: Date.now(),
            },
          ]);
          speak(botReply.content);

          // Only save user's input as a memory if it's not a simple greeting and not just recalling a memory
          const greetings = ['hi', 'hello', 'hey', 'hola', 'namaste'];
          const isGreeting = greetings.some(
            greeting =>
              userText.toLowerCase() === greeting ||
              userText.toLowerCase().startsWith(greeting + ' ')
          );

          // Don't save general fallback or memory reflection messages as new memories to avoid clutter
          const isMemoryRecallOrReflection =
            botReply.topic === 'reflection' ||
            botReply.topic === 'greeting' ||
            (botReply.topic !== 'general' &&
              userText.toLowerCase().includes(botReply.topic.toLowerCase()));

          if (!isGreeting && !isMemoryRecallOrReflection) {
            saveMemory(userText, botReply.topic);
          } else if (botReply.topic === 'grandma') {
            // Always save grandma-related inputs to build the story
            saveMemory(userText, botReply.topic);
          }

          setIsBotTyping(false);
        },
        Math.random() * 1500 + 1000
      );
    },
    [
      inputValue,
      isBotTyping,
      generateReply,
      memories,
      speak,
      saveMemory,
      currentConversationTopic,
    ]
  ); // Add all dependencies

  // Effect for Speech Recognition API setup
  // This useEffect now correctly references handleSend which is already defined.
  useEffect(() => {
    if (
      !('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)
    ) {
      console.warn('Speech recognition not supported in this browser.');
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => {
      setIsListening(true);
      setInputValue('Listening...');
    };

    recognitionRef.current.onresult = event => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      setIsListening(false);
      // Automatically send the message after recognition
      if (transcript.trim()) {
        handleSend(transcript.trim()); // handleSend is correctly used here
      }
    };

    recognitionRef.current.onerror = event => {
      setIsListening(false);
      console.error('Speech recognition error:', event.error);
      if (
        event.error === 'not-allowed' ||
        event.error === 'Permission denied'
      ) {
        alert(
          'Microphone access denied. Please allow microphone permissions for speech input.'
        );
      } else if (event.error === 'no-speech') {
        alert('No speech detected. Please try again.');
      } else {
        alert(`Speech recognition error: ${event.error}`);
      }
    };

    recognitionRef.current.onend = () => setIsListening(false);

    // Cleanup function for useEffect
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
      }
    };
  }, [handleSend]); // handleSend is now correctly in the dependency array

  // Clear all chat messages
  const handleClearChat = useCallback(() => {
    if (
      window.confirm(
        'Are you sure you want to clear all chat messages? This action cannot be undone.'
      )
    ) {
      setMessages([]);
      setCurrentConversationTopic(null); // Reset conversation topic
    }
  }, []);

  // Handle keyboard input (Enter to send, Shift+Enter for new line)
  const handleKeyPress = useCallback(
    event => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100%"
      width="100%"
      sx={{ background: 'linear-gradient(135deg, #f0f4f8, #d9e2ec)' }}
    >
      <Box
        width={{ xs: '95%', sm: '90%', md: '80%', lg: '70%' }}
        maxWidth="700px"
        minHeight="500px"
        height="90%"
        maxHeight="750px"
        display="flex"
        flexDirection="column"
        py={2}
        px={{ xs: 1.5, sm: 2 }}
        boxShadow={6}
        borderRadius={3}
        bgcolor="#ffffff"
        sx={{ border: '1px solid #e0e0e0' }}
      >
        <Typography
          variant="h5"
          mt={0}
          mb={1}
          fontWeight="bold"
          color="primary"
          textAlign="center"
        >
          SAHAAY CHATBOT
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Paper
          sx={{
            flex: 1,
            borderRadius: 2,
            overflowY: 'auto',
            p: 2,
            background: '#fdfdfd',
            mb: 1.5,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          {messages.length === 0 && !isBotTyping && (
            <Typography
              variant="body1"
              color="text.secondary"
              textAlign="center"
              sx={{ mt: 'auto', mb: 'auto', p: 2 }}
            >
              Start a conversation with Sahaay!
            </Typography>
          )}

          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                width: 'fit-content',
                maxWidth: '80%',
              }}
            >
              <Box sx={{ textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mb: 0.2 }}
                >
                  {msg.sender === 'user' ? userName : 'Sahaay'} &bull;{' '}
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
                {msg.image ? (
                  <>
                    <Chip
                      label={msg.text}
                      sx={{
                        backgroundColor:
                          msg.sender === 'user' ? '#c5e1a5' : '#bbdefb',
                        padding: '8px 12px',
                        height: 'auto',
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                        },
                        mb: 1,
                      }}
                    />
                    <Box sx={{ maxWidth: '100%', mt: 0.5 }}>
                      <img
                        src={msg.image}
                        alt="predefined"
                        style={{
                          maxWidth: '100%',
                          borderRadius: 8,
                          display: 'block',
                        }}
                      />
                    </Box>
                  </>
                ) : (
                  <Chip
                    label={msg.text}
                    sx={{
                      backgroundColor:
                        msg.sender === 'user' ? '#c5e1a5' : '#bbdefb',
                      padding: '8px 12px',
                      height: 'auto',
                      '& .MuiChip-label': {
                        whiteSpace: 'normal',
                        wordBreak: 'break-word',
                      },
                    }}
                  />
                )}
              </Box>
            </motion.div>
          ))}
          {isBotTyping && (
            <Box
              sx={{
                alignSelf: 'flex-start',
                display: 'flex',
                alignItems: 'center',
                mt: 1,
              }}
            >
              <Typography variant="caption" color="text.secondary" mr={1}>
                Sahaay is typing
              </Typography>
              <CircularProgress size={16} />
            </Box>
          )}
          {isListening && (
            <Box
              sx={{
                alignSelf: 'flex-end',
                display: 'flex',
                alignItems: 'center',
                mt: 1,
                mr: 1,
              }}
            >
              <CircularProgress size={16} sx={{ mr: 1 }} />
              <Typography variant="caption" color="text.secondary">
                Listening...
              </Typography>
            </Box>
          )}
          <div ref={messagesEndRef} />
        </Paper>

        <Box display="flex" gap={1} alignItems="flex-end" mb={1}>
          <TextField
            fullWidth
            multiline
            maxRows={4}
            size="small"
            variant="outlined"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={isBotTyping}
            sx={{
              '& .MuiOutlinedInput-root': {
                padding: '8px 14px',
                alignItems: 'flex-end',
                borderRadius: '24px',
                backgroundColor: '#e8f0fe',
              },
            }}
          />
          <Tooltip title={isListening ? 'Stop Listening' : 'Start Listening'}>
            <IconButton
              onClick={() => {
                if (isListening) {
                  recognitionRef.current?.stop();
                } else {
                  setInputValue('');
                  recognitionRef.current?.start();
                }
              }}
              color="primary"
              disabled={isBotTyping || isSpeaking}
            >
              {isListening ? <MicOffIcon /> : <MicIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Send Message">
            <IconButton
              onClick={() => handleSend()}
              color="primary"
              disabled={!inputValue.trim() || isBotTyping}
            >
              <SendIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Image functionality is triggered by keywords (e.g., 'grandma')">
            <span>
              <IconButton disabled color="secondary">
                <ImageIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Box>

        <Box
          mt={1}
          pb={0.5}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Tooltip title={voiceEnabled ? 'Disable Voice' : 'Enable Voice'}>
            <IconButton onClick={() => setVoiceEnabled(v => !v)}>
              {voiceEnabled ? (
                <VolumeUpIcon color="primary" />
              ) : (
                <VolumeOffIcon color="action" />
              )}
            </IconButton>
          </Tooltip>

          <Tooltip title="Stop Bot Speaking">
            <IconButton onClick={stopSpeaking} disabled={!isSpeaking}>
              <StopIcon color={isSpeaking ? 'error' : 'action'} />
            </IconButton>
          </Tooltip>

          <Tooltip title="View Your Memories">
            <IconButton onClick={() => setMemoriesDialog(true)}>
              <MemoryIcon color="primary" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Recall Last Memory">
            <IconButton
              onClick={bringReference}
              disabled={memories.length === 0}
            >
              <MemoryIcon color="secondary" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Clear Chat History">
            <IconButton onClick={handleClearChat} color="error">
              <DeleteForeverIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Memories Dialog */}
        <Dialog
          open={memoriesDialog}
          onClose={() => setMemoriesDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Your Memories</DialogTitle>
          <DialogContent dividers sx={{ minHeight: '200px' }}>
            {memories.length === 0 ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: 'center', mt: 4 }}
              >
                No memories saved yet. Start chatting to create some!
              </Typography>
            ) : (
              <List>
                {memories.map((m, i) => (
                  <React.Fragment key={m.id}>
                    <ListItem
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 1.5,
                      }}
                    >
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="body2" fontWeight="bold">
                          {m.text}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Topic: {m.topic} &bull;{' '}
                          {new Date(m.timestamp).toLocaleDateString()}{' '}
                          {new Date(m.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Typography>
                      </Box>
                      <Tooltip title="Delete Memory">
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={() => deleteMemory(m.id)}
                          size="small"
                        >
                          <CloseIcon fontSize="small" color="error" />
                        </IconButton>
                      </Tooltip>
                    </ListItem>
                    {i < memories.length - 1 && <Divider component="li" />}
                  </React.Fragment>
                ))}
              </List>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setMemoriesDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default ChatPage;