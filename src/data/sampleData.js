export const quickReplies = [
  {
    id: 'weather',
    prompt: 'Hi, what is the weather',
    helper: 'Get immediate AI generated response',
  },
  {
    id: 'location',
    prompt: 'Hi, what is my location',
    helper: 'Get immediate AI generated response',
  },
  {
    id: 'temperature',
    prompt: 'Hi, what is the temperature',
    helper: 'Get immediate AI generated response',
  },
  {
    id: 'greeting',
    prompt: 'Hi, how are you',
    helper: 'Get immediate AI generated response',
  },
];

export const promptResponses = {
  'hi, what is the weather':
    'Today looks bright with clear skies. Expect a high of 27°C and gentle winds — perfect for a walk!',
  'hi, what is my location':
    'You are currently in San Francisco, California. Let me know if you need recommendations nearby.',
  'hi, what is the temperature':
    'It is currently 24°C. The temperature will dip later tonight, so maybe keep a light jacket handy.',
  'hi, how are you':
    "I am feeling helpful! How can I make your day easier?",
  hi: 'Hi There. How can I assist you today?',
  'can you help me out here':
    "Absolutely. Tell me more about what you are trying to solve and I'll do my best.",
  'can you explain restful apis?':
    'RESTful APIs are designed around the REST (Representational State Transfer) architecture, which uses HTTP requests to access and manipulate data. They follow a stateless, client-server, cacheable communications protocol.',
};

export const initialConversations = [
  {
    id: 'conv-1',
    title: 'Morning Catch Up',
    savedAt: '10:33 AM',
    day: 'Today',
    rating: 4,
    feedback: 'Not a good experience',
    messages: [
      { id: 'c1-m1', sender: 'user', text: 'Hi!', time: '10:33 AM' },
      {
        id: 'c1-m2',
        sender: 'ai',
        text: 'Hi There. How can I assist you today?',
        time: '10:33 AM',
        reaction: 'like',
      },
      { id: 'c1-m3', sender: 'user', text: 'How are you today?', time: '10:34 AM' },
      {
        id: 'c1-m4',
        sender: 'ai',
        text: "As an AI Language Model, I don't have the details",
        time: '10:34 AM',
        reaction: 'dislike',
      },
      { id: 'c1-m5', sender: 'user', text: 'How are you?', time: '10:35 AM' },
    ],
  },
  {
    id: 'conv-2',
    title: 'Help Needed',
    savedAt: '11:02 AM',
    day: 'Today',
    rating: 2,
    feedback: 'Response felt generic',
    messages: [
      { id: 'c2-m1', sender: 'user', text: 'Hi! Can you help me out here', time: '11:01 AM' },
      {
        id: 'c2-m2',
        sender: 'ai',
        text: 'As an AI Language Model, I cannot help you out!',
        time: '11:02 AM',
        reaction: 'dislike',
      },
    ],
  },
];

