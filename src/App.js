import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatPage from './pages/ChatPage';
import HistoryPage from './pages/HistoryPage';
import { initialConversations, promptResponses, quickReplies } from './data/sampleData';
import './App.css';

const STORAGE_KEY = 'bot-ai-conversations';
const DEFAULT_FEEDBACK = 'Auto-saved conversation.';
const DEFAULT_RATING = 5;

const normalizePrompt = (value) =>
  value
    .toLowerCase()
    .replace(/[?!.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const normalizedPromptResponses = Object.entries(promptResponses).reduce((acc, [key, value]) => {
  acc[normalizePrompt(key)] = value;
  return acc;
}, {});

const loadStoredConversations = () => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('Could not read saved conversations', err);
    }
  }
  return initialConversations;
};

function AppContainer() {
  const location = useLocation();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState(loadStoredConversations);
  const [draftMessages, setDraftMessages] = useState([]);
  const [draftRating, setDraftRating] = useState(0);
  const [draftFeedback, setDraftFeedback] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [activeConversationId, setActiveConversationId] = useState(null);

  const activeConversation = useMemo(
    () => conversations.find((conv) => conv.id === activeConversationId) || null,
    [conversations, activeConversationId],
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations]);

  const resetDraft = () => {
    setDraftMessages([]);
    setDraftRating(0);
    setDraftFeedback('');
  };

  const handleAsk = (rawInput) => {
    if (activeConversation) {
      return;
    }

    const cleaned = rawInput.trim();
    if (!cleaned) {
      return;
    }

    setStatusMessage('');
    const timeStamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: cleaned,
      time: timeStamp,
    };

    const responseKey = normalizePrompt(cleaned);
    const aiText = normalizedPromptResponses[responseKey] || 'Sorry, Did not understand your query!';

    const aiMessage = {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: aiText,
      time: timeStamp,
      reaction: null,
    };

    setDraftMessages((prev) => {
      const next = [...prev, userMessage];
      next.push(aiMessage);
      return next;
    });
  };

  const handleReactionChange = (messageId, value) => {
    if (activeConversation) {
      return;
    }
    setDraftMessages((prev) =>
      prev.map((message) =>
        message.id === messageId ? { ...message, reaction: message.reaction === value ? null : value } : message,
      ),
    );
  };

  const handleSaveConversation = () => {
    if (activeConversation) {
      return;
    }
    if (!draftMessages.length) {
      setStatusMessage('Start a conversation before saving.');
      return;
    }
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newConversation = {
      id: `conv-${now.getTime()}`,
      title: `Conversation ${conversations.length + 1}`,
      savedAt: formattedTime,
      day: now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      rating: draftRating || DEFAULT_RATING,
      feedback: draftFeedback.trim() || DEFAULT_FEEDBACK,
      messages: draftMessages,
    };

    setConversations((prev) => [newConversation, ...prev]);
    setStatusMessage('Conversation saved to history.');
    resetDraft();
  };

  const handleSelectConversation = (conversationId) => {
    setActiveConversationId(conversationId);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleNewChat = () => {
    setActiveConversationId(null);
    resetDraft();
    setStatusMessage('');
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleNavigateHistory = () => {
    navigate('/history');
  };

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        onNewChat={handleNewChat}
        onShowHistory={handleNavigateHistory}
        onSelectConversation={handleSelectConversation}
        activeConversationId={activeConversationId}
        currentPath={location.pathname}
      />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <ChatPage
                quickReplies={quickReplies}
                messages={activeConversation ? activeConversation.messages : draftMessages}
                rating={activeConversation ? activeConversation.rating : draftRating}
                feedback={activeConversation ? activeConversation.feedback : draftFeedback}
                onAsk={handleAsk}
                onReactionChange={handleReactionChange}
                onRatingChange={setDraftRating}
                onFeedbackChange={setDraftFeedback}
                onSaveConversation={handleSaveConversation}
                statusMessage={statusMessage}
                isReadOnly={Boolean(activeConversation)}
                onExitSaved={handleNewChat}
              />
            }
          />
          <Route
            path="/history"
            element={<HistoryPage conversations={conversations} onLoadConversation={handleSelectConversation} />}
          />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContainer />
    </BrowserRouter>
  );
}

export default App;
