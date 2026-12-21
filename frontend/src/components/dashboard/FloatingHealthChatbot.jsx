import React, { useState, useRef, useEffect } from 'react';
import { useTx } from '../../i18n/useTx';
import { createPortal } from 'react-dom';
import { apiUrl } from '../../config/api';
import { checkRedFlag, detectCountry, EMERGENCY, emergencyLabel, evaluateDraftEmergencyRules } from '../../utils/redflag';
import { hasAiConsent } from '../../utils/consent';
import { screenAiAnswer } from '../../utils/answerSafety';
import { getSafetyCopy } from '../../i18n/safetyCopy';
import AiConsentModal from '../AiConsentModal';
import { trackEvent } from '../../utils/analytics';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Mic,
  Maximize2,
  Minimize2,
  ChevronDown,
  Stethoscope,
  User as UserIcon,
  HelpCircle,
  Paperclip,
  FileText,
  Image as ImageIcon,
  Camera
} from 'lucide-react';

function WhatsAppIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.39C16.32 14.27 15.1 13.67 14.88 13.58C14.65 13.5 14.49 13.46 14.32 13.71C14.16 13.96 13.69 14.51 13.55 14.67C13.4 14.84 13.26 14.86 13.01 14.73C12.76 14.61 11.97 14.35 11.03 13.51C10.29 12.85 9.8 12.04 9.65 11.79C9.51 11.54 9.64 11.41 9.76 11.28C9.87 11.17 10.01 10.99 10.13 10.85C10.26 10.7 10.3 10.59 10.38 10.43C10.46 10.26 10.42 10.12 10.36 10C10.3 9.87 9.81 8.67 9.6 8.18C9.4 7.7 9.2 7.76 9.05 7.75C8.91 7.74 8.75 7.74 8.58 7.74C8.42 7.74 8.15 7.8 7.93 8.04C7.7 8.29 7.07 8.88 7.07 10.08C7.07 11.28 7.95 12.44 8.07 12.6C8.19 12.77 9.78 15.22 12.22 16.27C12.8 16.52 13.25 16.67 13.61 16.78C14.19 16.97 14.72 16.94 15.13 16.88C15.6 16.81 16.57 16.29 16.78 15.71C16.98 15.14 16.98 14.65 16.92 14.54C16.86 14.44 16.82 14.51 16.57 14.39Z" />
    </svg>
  );
}
import { getCategoryQuickPrompts } from '../../data/categoryChatConfigs';
import { useLanguage } from '../../context/LanguageContext';

export default function FloatingHealthChatbot({
  user,
  activeCategory,
  inline = false,
  compact = false,
  onClose = null,
  onMessageSent = null,
  onMessagesChange = null,
  initialMessages = null,
  onStartAssessment,
  customQuickPrompts = null,
  externalPrompt = null,
  onSaveReport = null
}) {
  const tx = useTx();
  const { currentLang, t } = useLanguage();
  const safety = getSafetyCopy(currentLang);
  const [consentOpen, setConsentOpen] = useState(false);
  const afterConsentRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileViewport(mobile);
      if (!mobile) {
        setIsMaximized(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMaximized || !isMobileViewport || typeof document === 'undefined') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMaximized, isMobileViewport]);

  // Going full screen on a phone remounts the input, so give focus back to it.
  useEffect(() => {
    if (!isMaximized || !isMobileViewport) return;
    document.querySelector('[data-chat-input]')?.focus({ preventScroll: true });
  }, [isMaximized, isMobileViewport]);
  const [inputMessage, setInputMessage] = useState('');
  const [audienceMode, setAudienceMode] = useState('patient');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [showUploadMenu, setShowUploadMenu] = useState(false);
  const [savedReportIds, setSavedReportIds] = useState({});
  const categoryTitle = activeCategory?.title || activeCategory?.name;
  const topicPrompts = getCategoryQuickPrompts(activeCategory?.id).map((q) => tx(q));
  const quickPrompts = topicPrompts.length > 0 ? topicPrompts : customQuickPrompts || [];

  // Runs `action` now if the user has consented, otherwise after they consent.
  const withConsent = (action) => {
    if (hasAiConsent()) {
      action();
      return;
    }
    afterConsentRef.current = action;
    setConsentOpen(true);
  };

  const buildWelcomeText = () =>
    categoryTitle ? `**${categoryTitle}**\n${safety.aiWelcome}` : safety.aiWelcome;

  const [messages, setMessages] = useState(() => {
    if (Array.isArray(initialMessages) && initialMessages.length > 0) {
      return initialMessages.map((m) =>
        m.sender === 'ai' && !m.isEmergency && !m.isServiceUnavailable && screenAiAnswer(m.text).blocked
          ? { ...m, text: safety.blockedAnswer, isBlocked: true, sources: [], followUpQuestions: [] }
          : m
      );
    }
    return [
      {
        id: 'welcome',
        sender: 'ai',
        timestamp: tx('Just now'),
        text: buildWelcomeText(),
        urgency: null
      }
    ];
  });

  useEffect(() => {
    if (onMessagesChange && messages.some((m) => m.sender === 'user')) {
      onMessagesChange(messages);
    }
  }, [messages]);

  // Dynamically update welcome message when language changes (preserve category context if set)
  useEffect(() => {
    setMessages(prev => {
      if (prev.length === 1 && (prev[0].id === 'welcome' || prev[0].id === 'welcome-reset')) {
        return [{
          ...prev[0],
          text: buildWelcomeText()
        }];
      }
      return prev;
    });
  }, [currentLang, activeCategory?.id]);

  const [whatsappPreviewText, setWhatsappPreviewText] = useState(null);

  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const uploadMenuRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (uploadMenuRef.current && !uploadMenuRef.current.contains(event.target)) {
        setShowUploadMenu(false);
      }
    };
    if (showUploadMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUploadMenu]);

  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const triggerFileInput = (acceptType) => {
    setShowUploadMenu(false);
    if (fileInputRef.current) {
      fileInputRef.current.removeAttribute('capture');
      fileInputRef.current.accept = acceptType;
      fileInputRef.current.click();
    }
  };

  const handleStartCamera = async () => {
    setShowUploadMenu(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (fileInputRef.current) {
        fileInputRef.current.accept = 'image/*';
        fileInputRef.current.setAttribute('capture', 'environment');
        fileInputRef.current.click();
      }
      return;
    }

    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access denied or unavailable, falling back:', err);
      setIsCameraActive(false);
      if (fileInputRef.current) {
        fileInputRef.current.accept = 'image/*';
        fileInputRef.current.setAttribute('capture', 'environment');
        fileInputRef.current.click();
      }
    }
  };

  useEffect(() => {
    if (isCameraActive && streamRef.current && videoRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [isCameraActive]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], `prescription-scan-${Date.now()}.jpg`, {
            type: 'image/jpeg'
          });
          setAttachedFile(file);
        }
        stopCamera();
      },
      'image/jpeg',
      0.92
    );
  };

  const SpeechRecognition = typeof window !== 'undefined'
    ? (window.SpeechRecognition || window.webkitSpeechRecognition)
    : null;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch { }
      }
    };
  }, []);

  const handleVoiceInput = () => {
    if (!SpeechRecognition) {
      alert('Voice dictation is not supported in this browser. Please type your query.');
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch { }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      const speechLangMap = {
        EN: 'en-IN',
        HI: 'hi-IN',
        MR: 'mr-IN',
        GU: 'gu-IN',
        BN: 'bn-IN',
        AR: 'ar-SA',
      };
      recognition.lang = speechLangMap[String(currentLang || 'EN').toUpperCase()] || 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputMessage(prev => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const isAllowed = file.type.startsWith('image/') || file.name.match(/\.(pdf|docx?|txt)$/i);
      if (!isAllowed) {
        alert('Only images (JPG, PNG, WebP) and documents (PDF, DOC, DOCX, TXT) are allowed.');
        return;
      }
      setAttachedFile(file);
    }
    e.target.value = '';
  };

  const handleWhatsAppShare = () => {
    const conversation = messages
      .slice(-4)
      .map(m => `${m.sender === 'ai' ? safety.aiName : 'User'}: ${m.text}`)
      .join('\n\n');

    const shareText = `*Health2App™ — Health Education Summary*\n\n${conversation}\n\n_${safety.answerDisclaimer}_`;
    trackEvent('share_initiated', import.meta.env);
    setWhatsappPreviewText(shareText);
  };

  const confirmWhatsAppShare = async () => {
    if (!whatsappPreviewText) return;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappPreviewText)}`;
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: tx("Health2App™ — Health Education Summary"),
          text: whatsappPreviewText,
        });
      } catch {
        // user cancelled native share
      }
    }
    setWhatsappPreviewText(null);
  };

  const handleNativeShare = async () => {
    if (!whatsappPreviewText || typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;
    try {
      await navigator.share({
        title: tx("Health2App™ — Health Education Summary"),
        text: whatsappPreviewText,
      });
      setWhatsappPreviewText(null);
    } catch {
      // user cancelled native share
    }
  };

  const isInitialMount = useRef(true);

  const scrollChatContainer = (smooth = true) => {
    // Keep the welcome message visible until the conversation starts.
    if (messages.length <= 1) return;
    if (chatContainerRef.current) {
      if (smooth) {
        chatContainerRef.current.scrollTo({
          top: chatContainerRef.current.scrollHeight,
          behavior: 'smooth'
        });
      } else {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }
  };

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    // Only scroll internally inside the chat box when user/AI sends a message
    if (isOpen || inline) {
      scrollChatContainer(true);
    }
  }, [messages, isTyping]);

  const lastExternalNonceRef = useRef(null);
  useEffect(() => {
    if (externalPrompt?.text && externalPrompt.nonce !== lastExternalNonceRef.current) {
      lastExternalNonceRef.current = externalPrompt.nonce;
      handleSend(externalPrompt.text);
    }
  }, [externalPrompt]);

  const timeNow = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Every AI reply passes the safety screen before it is stored or shown.
  const toAiMessage = (data) => {
    const { blocked } = screenAiAnswer(data.replyText);
    return {
      id: (Date.now() + 1).toString(),
      sender: 'ai',
      text: blocked ? safety.blockedAnswer : data.replyText,
      isBlocked: blocked,
      urgency: blocked ? null : data.urgency || null,
      sources: !blocked && Array.isArray(data.sources) ? data.sources : [],
      followUpQuestions: !blocked && Array.isArray(data.followUpQuestions) ? data.followUpQuestions : [],
      timestamp: timeNow()
    };
  };

  // Local emergency check: no network, no AI and no consent needed.
  const buildEmergencyMessage = (text) => {
    const type = checkRedFlag(text);
    const draft = type ? null : evaluateDraftEmergencyRules(text);
    const matched = type || (draft?.matched ? draft.categoryId : null);
    if (!matched) return null;
    const numbers = EMERGENCY[detectCountry()] || EMERGENCY.DEFAULT;
    const number = numbers.main || safety.localNumber;
    const isCrisis = matched === 'selfharm' || matched === 'self_harm';
    const label = emergencyLabel(matched, currentLang);
    const body = isCrisis
      ? `${safety.crisisBody.replace('{number}', number)}${numbers.mental ? `\n• ${numbers.mental}` : ''}`
      : safety.urgentBody.replace('{number}', number).replace('{label}', label).replace(/ {2,}/g, ' ');
    return {
      isCrisis,
      message: {
        id: `emergency-${Date.now()}`,
        sender: 'ai',
        isEmergency: true,
        urgency: 'RED',
        callNumber: numbers.main ? numbers.main.split('/')[0].trim() : null,
        text: `**${safety.urgentTitle}**\n\n${body}`,
        timestamp: timeNow()
      }
    };
  };

  const handleSend = async (textToSend = inputMessage) => {
    const text = (typeof textToSend === 'string' ? textToSend : inputMessage).trim();
    if ((!text && !attachedFile) || isTyping) return;

    const emergency = buildEmergencyMessage(text);

    if (!hasAiConsent()) {
      if (emergency) {
        // Show the warning at once. Nothing is sent to the AI.
        setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text, timestamp: timeNow() }, emergency.message]);
        setInputMessage('');
        return;
      }
      if (typeof textToSend === 'string') setInputMessage(text);
      withConsent(() => handleSend(text));
      return;
    }

    let messageText = text;
    if (attachedFile && !text) {
      messageText = `Uploaded ${attachedFile.type.startsWith('image/') ? 'image' : 'document'}: ${attachedFile.name}`;
    }

    const currentAttachment = attachedFile;
    const recentHistory = messages
      .filter((m) => m.id !== 'welcome' && m.id !== 'welcome-reset')
      .slice(-6)
      .map((m) => ({ sender: m.sender, text: m.text }));

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageText,
      attachment: currentAttachment ? { name: currentAttachment.name, size: currentAttachment.size, type: currentAttachment.type } : null,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setAttachedFile(null);

    if (emergency) {
      setMessages(prev => [...prev, emergency.message]);
      if (emergency.isCrisis) return;
    }

    setIsTyping(true);
    trackEvent('chat_started', import.meta.env);
    if (onMessageSent) {
      onMessageSent(messageText);
    }

    if (currentAttachment) {
      try {
        const fd = new FormData();
        fd.append('file', currentAttachment);
        fd.append('message', text || tx('Please explain this attached report ({x}).', { x: currentAttachment.name }));
        fd.append('language', currentLang || 'EN');
        fd.append('category', activeCategory?.id || 'symptoms');
        fd.append('history', JSON.stringify(recentHistory));

        const response = await fetch(apiUrl('/api/chat/attachment'), {
          method: 'POST',
          body: fd,
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data?.replyText) {
          throw new Error(data?.error || `Attachment analysis failed (${response.status})`);
        }
        setMessages(prev => [...prev, toAiMessage(data)]);
      } catch {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          isServiceUnavailable: true,
          text: safety.attachmentUnavailable,
          urgency: null,
          sources: [],
          timestamp: timeNow()
        }]);
      } finally {
        setIsTyping(false);
      }
      return;
    }

    const fetchWithTimeout = async (timeoutMs) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(apiUrl('/api/chat'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: text,
            language: currentLang || 'EN',
            category: activeCategory?.title || activeCategory?.id || 'symptoms',
            history: recentHistory
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.replyText) {
          throw new Error(data?.error || `AI request failed (${res.status})`);
        }
        return data;
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      const startTs = Date.now();
      let data;
      try {
        data = await fetchWithTimeout(20000);
      } catch (firstErr) {
        const elapsed = Date.now() - startTs;
        if (elapsed < 21000) {
          await new Promise((r) => setTimeout(r, 2000));
          const remaining = Math.max(2000, 25000 - (Date.now() - startTs));
          data = await fetchWithTimeout(remaining);
        } else {
          throw firstErr;
        }
      }

      setMessages(prev => [...prev, toAiMessage(data)]);
    } catch {
      trackEvent('chat_unavailable', import.meta.env);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        isServiceUnavailable: true,
        retryText: text,
        text: safety.unavailable,
        urgency: null,
        sources: [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        timestamp: tx('Just now'),
        text: safety.aiCleared,
        urgency: null
      }
    ]);
  };

  const isDarkBoard = Boolean(compact);

  // Safely render **bold** spans without raw markdown asterisks
  const renderFormattedText = (text) => {
    if (!text || typeof text !== 'string') return text;
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={i} className="font-extrabold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  // Render message item (shared between inline and floating modes)
  const renderMessages = () => (
    <div
      ref={chatContainerRef}
      className={`flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm ${isDarkBoard ? 'bg-transparent' : 'bg-slate-50/70'
        }`}
    >
      {messages.map((msg) => {
        const isAi = msg.sender === 'ai';

        return (
          <div
            key={msg.id}
            className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
          >
            <div className={`flex items-start gap-2.5 max-w-[92%] sm:max-w-[85%] ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>
              {/* Avatar Icon */}
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-white"
                style={{
                  background: isAi
                    ? 'var(--landing-primary, #B5123B)'
                    : 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))',
                }}
              >
                {isAi ? <Bot className="w-4 h-4 stroke-[2.3]" /> : <UserIcon className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`p-3.5 sm:p-4 rounded-2xl leading-relaxed whitespace-pre-wrap ${isAi
                  ? isDarkBoard
                    ? 'bg-white/95 text-slate-800 border shadow-sm rounded-tl-xs backdrop-blur-sm'
                    : 'bg-white text-slate-800 border shadow-xs rounded-tl-xs'
                  : 'text-white shadow-xs rounded-tr-xs'
                  }`}
                style={
                  isAi
                    ? { borderColor: 'var(--landing-border, #F5C4D0)' }
                    : { background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }
                }
              >
                {/* AI Header with Clinical Urgency Badge */}
                {isAi && (
                  <div
                    className="flex items-center justify-between gap-2 pb-2 mb-2 flex-wrap border-b"
                    style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
                  >
                    <span
                      className="text-[11px] font-black uppercase tracking-wider"
                      style={{ color: 'var(--landing-primary, #B5123B)' }}
                    >
                      {safety.aiName}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText(msg.text || '')}
                        className="min-h-[36px] sm:min-h-[28px] text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        title={tx("Copy text")}
                      >
                        {tx("Copy")}
                      </button>
                    {msg.urgency && (
                      <div>
                        {msg.urgency === 'RED' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-300 text-[11px] font-black">
                            <AlertCircle className="w-3 h-3 text-rose-600" />
                            {safety.badgeRed}
                          </span>
                        )}
                        {msg.urgency === 'YELLOW' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 text-[11px] font-black">
                            <AlertTriangle className="w-3 h-3 text-amber-600" />
                            {safety.badgeYellow}
                          </span>
                        )}
                        {msg.urgency === 'GREEN' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300 text-[11px] font-black">
                            {safety.badgeGreen}
                          </span>
                        )}
                      </div>
                    )}
                    </div>
                  </div>
                )}

                {/* User Attachment Display */}
                {msg.attachment && (
                  <div className="mb-2 p-2 rounded-xl bg-black/20 border border-white/20 flex items-center gap-2 text-xs text-white">
                    <FileText className="w-4 h-4 text-white shrink-0" />
                    <div className="truncate flex-1 text-left">
                      <div className="font-semibold truncate text-[11px]">{msg.attachment.name}</div>
                      <div className="text-[11px] text-white/80">
                        {(msg.attachment.size / 1024).toFixed(1)} KB
                      </div>
                    </div>
                  </div>
                )}

                {isAi ? (() => {
                  const raw = String(msg.text || '');
                  const sectionRegex = /(?:^|\n)(?:#{1,3}\s*|\*\*)?(Key Symptoms(?: and Findings)?|Missing Clinical Information|Supporting(?: Clinical)? Evidence|Suggested Next Steps?|Red Flags(?: \/ Emergency Considerations)?)(?:\*\*)?:?\s*\n/gi;
                  const matches = [...raw.matchAll(sectionRegex)];
                  if (matches.length >= 2) {
                    const sections = matches.map((m, idx) => {
                      const start = m.index + m[0].length;
                      const end = idx + 1 < matches.length ? matches[idx + 1].index : raw.length;
                      return { title: m[1].trim(), body: raw.slice(start, end).trim() };
                    }).filter((s) => s.body);
                    if (sections.length >= 2) {
                      return (
                        <div className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed">
                          {sections.map((sec, sIdx) => (
                            <div key={sIdx} className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                              <div className="text-[11px] font-black uppercase tracking-wide text-[var(--landing-primary,#B5123B)] mb-1">
                                {sec.title}
                              </div>
                              <div>{renderFormattedText(sec.body)}</div>
                            </div>
                          ))}
                        </div>
                      );
                    }
                  }
                  return <div className="text-xs sm:text-[13.5px] leading-relaxed">{renderFormattedText(msg.text)}</div>;
                })() : (
                  <div className="text-xs sm:text-[13.5px] leading-relaxed">{renderFormattedText(msg.text)}</div>
                )}

                {isAi && msg.isEmergency && msg.callNumber && (
                  <a
                    href={`tel:${msg.callNumber}`}
                    className="mt-3 inline-flex items-center min-h-[44px] px-5 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
                  >
                    {msg.callNumber}
                  </a>
                )}

                {isAi && !String(msg.id).startsWith('welcome') && !msg.isEmergency && !msg.isServiceUnavailable && (
                  <div className="mt-3 pt-2.5 border-t border-slate-200 space-y-2 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{safety.doctorQuestionsTitle}</p>
                      <ul className="mt-1 pl-4 list-disc text-slate-700">
                        {safety.doctorQuestions.map((q) => <li key={q}>{q}</li>)}
                      </ul>
                    </div>
                    <p className="text-slate-600">{safety.answerDisclaimer}</p>
                  </div>
                )}

                {/* Response Sources (expandable, only when explicitly returned by backend) */}
                {isAi && msg.sources && msg.sources.length > 0 && (
                  <details className={`mt-3 pt-2.5 border-t text-[11px] ${isDarkBoard ? 'border-slate-200 text-slate-600' : 'border-slate-100 text-slate-600'}`}>
                    <summary className="flex items-center gap-1.5 cursor-pointer font-semibold text-[var(--landing-primary,#B5123B)] select-none">
                      <ShieldCheck className="w-3.5 h-3.5 text-[var(--landing-primary,#B5123B)] shrink-0" />
                      <span>{tx("Sources & References (")}es ({msg.sources.length})</span>
                    </summary>
                    <ul className="mt-1.5 pl-5 list-disc space-y-0.5 text-[11px] text-slate-600">
                      {msg.sources.map((s, sIdx) => (
                        <li key={sIdx}>{typeof s === 'string' ? s : s?.title || s?.institution || tx("Reference")}</li>
                      ))}
                    </ul>
                  </details>
                )}

                {isAi && msg.isServiceUnavailable && (
                  <div className="mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (onClose) onClose();
                        const el = document.getElementById('explore-health') || document.querySelector('main');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
                    >
                      {tx("Browse health topics")}
                    </button>
                    {msg.retryText && (
                      <button
                        type="button"
                        onClick={() => handleSend(msg.retryText)}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-700 text-white hover:bg-amber-800 transition-colors cursor-pointer"
                      >
                        {tx("Try Again")}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleWhatsAppShare}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-[var(--landing-border,#F5C4D0)] text-[var(--landing-primary,#B5123B)] hover:bg-[var(--landing-secondary,#FCE8EE)] transition-colors cursor-pointer"
                    >
                      {tx("Share on WhatsApp")}
                    </button>
                  </div>
                )}

                {isAi && Array.isArray(msg.followUpQuestions) && msg.followUpQuestions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.followUpQuestions.map((q, qIdx) => (
                      <button
                        key={qIdx}
                        type="button"
                        onClick={() => handleSend(q)}
                        className="text-left text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--landing-secondary,#FCE8EE)] hover:opacity-85 text-[var(--landing-primary,#B5123B)] border border-[var(--landing-border,#F5C4D0)] transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {isAi && onSaveReport && msg.id && !String(msg.id).startsWith('welcome') && !msg.isServiceUnavailable && !msg.isEmergency && (
                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      disabled={Boolean(savedReportIds[msg.id])}
                      onClick={() => {
                        const msgIdx = messages.findIndex((m) => m.id === msg.id);
                        const prevUser = msgIdx > 0
                          ? [...messages.slice(0, msgIdx)].reverse().find((m) => m.sender === 'user')
                          : null;
                        const report = {
                          id: `rep-${Date.now()}`,
                          title: prevUser?.text
                            ? (prevUser.text.length > 48 ? `${prevUser.text.slice(0, 48)}...` : prevUser.text)
                            : `${categoryTitle || 'Health'} education summary`,
                          category: categoryTitle || 'General health',
                          urgency: msg.urgency || null,
                          date: new Date().toISOString(),
                          summary: msg.text,
                          sources: msg.sources || [],
                        };
                        onSaveReport(report);
                        setSavedReportIds((prev) => ({ ...prev, [msg.id]: true }));
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer border ${
                        savedReportIds[msg.id]
                          ? 'cursor-default'
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:opacity-90'
                      }`}
                      style={
                        savedReportIds[msg.id]
                          ? {
                              backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                              color: 'var(--landing-primary, #B5123B)',
                              borderColor: 'var(--landing-border, #F5C4D0)',
                            }
                          : undefined
                      }
                    >
                      {savedReportIds[msg.id] ? tx("Saved to Library") : tx("Save to Library")}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <span className="text-[11px] mt-1 px-10 text-slate-500">
              {msg.timestamp}
            </span>
          </div>
        );
      })}

      {/* Typing Indicator */}
      {isTyping && (
        <div
          className="flex items-center gap-2 p-3 rounded-2xl border shadow-xs max-w-[140px] bg-white/95"
          style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
        >
          <span className="text-xs font-bold text-slate-600">{t('chat', 'evaluating', 'Evaluating')}</span>
          <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}></span>
          <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0.2s]" style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}></span>
          <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0.4s]" style={{ backgroundColor: 'var(--landing-primary, #B5123B)' }}></span>
        </div>
      )}
    </div>
  );

  const startTyping = (text) => {
    setInputMessage(text);
    inputRef.current?.focus();
  };

  const renderStarterActions = () => messages.length <= 1 && (
    <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-1.5 shrink-0 overflow-x-auto no-scrollbar [&>button]:shrink-0 sm:flex-wrap">
      {[
        { label: tx("Understand a symptom"), onClick: () => startTyping(`${tx('What are common causes of')} `) },
        { label: tx("Verify Internet Health Claim"), onClick: () => startTyping('Fact-check this health claim I saw online: ') },
        { label: tx("Explain My Doctor's Advice"), onClick: () => startTyping("Please explain my doctor's advice in simple words: ") },
        { label: tx("Understand a report"), onClick: () => withConsent(() => setShowUploadMenu(true)) },
        { label: tx("Explain a medical term"), onClick: () => startTyping(`${tx('Please explain this medical term in simple language:')} `) },
        { label: tx("General health topic"), onClick: () => startTyping(`${tx('Please explain this health topic:')} `) },
      ].map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={action.onClick}
          className="min-h-[32px] text-xs font-semibold px-3 py-1 rounded-full border transition-colors cursor-pointer hover:opacity-85"
          style={{
            backgroundColor: 'var(--landing-secondary, #FCE8EE)',
            color: 'var(--landing-primary, #B5123B)',
            borderColor: 'var(--landing-border, #F5C4D0)',
          }}
        >
          {action.label}
        </button>
      ))}
      {quickPrompts.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => handleSend(q)}
          className="min-h-[32px] text-xs font-medium px-3 py-1 rounded-full border bg-white text-slate-700 cursor-pointer hover:bg-slate-50"
          style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
        >
          {q}
        </button>
      ))}
    </div>
  );

  // Render chat input form
  const renderInputBar = () => (
    <div
      className={`p-2 sm:p-2.5 border-t shrink-0 ${isDarkBoard ? 'bg-white/90 backdrop-blur-md' : 'bg-white'}`}
      style={{ borderColor: 'var(--landing-border, #F5C4D0)' }}
    >
      {/* Audience Mode Toggle: Patient vs Healthcare Professional */}
      <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
        <span className="text-slate-500 font-medium truncate">
          {audienceMode === 'professional' ? 'Healthcare Professional educational view' : 'Simple patient-friendly explanation'}
        </span>
        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setAudienceMode('patient')}
            className={`px-2.5 py-0.5 rounded-full font-bold transition-colors cursor-pointer ${
              audienceMode === 'patient' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
            style={audienceMode === 'patient' ? { background: 'var(--landing-cta-gradient)' } : undefined}
          >
            Patient
          </button>
          <button
            type="button"
            onClick={() => setAudienceMode('professional')}
            className={`px-2.5 py-0.5 rounded-full font-bold transition-colors cursor-pointer ${
              audienceMode === 'professional' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
            style={audienceMode === 'professional' ? { background: 'var(--landing-cta-gradient)' } : undefined}
          >
            Healthcare Professional
          </button>
        </div>
      </div>
      {/* Hidden File Input for images and document files */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*,.pdf,.doc,.docx,.txt"
        className="hidden"
      />

      {/* Attached file preview chip */}
      {attachedFile && (
        <div
          className="mb-2 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs animate-in fade-in"
          style={{
            backgroundColor: 'var(--landing-secondary, #FCE8EE)',
            borderColor: 'var(--landing-border, #F5C4D0)',
            color: 'var(--landing-primary, #B5123B)',
          }}
        >
          <div className="flex items-center gap-1.5 truncate">
            <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--landing-primary, #B5123B)' }} />
            <span className="font-semibold truncate text-[11px]">{attachedFile.name}</span>
            <span className="text-[11px] text-slate-500">({(attachedFile.size / 1024).toFixed(1)} KB)</span>
          </div>
          <button
            type="button"
            onClick={() => setAttachedFile(null)}
            className="p-0.5 rounded-full hover:bg-white/60 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            title={tx("Remove attachment")}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className={`flex items-center gap-1.5 rounded-xl border p-1 transition-all ${isDarkBoard
          ? 'bg-[#F8FAF9] border-[var(--landing-border,#F5C4D0)] focus-within:border-[var(--landing-primary,#B5123B)] focus-within:ring-2 focus-within:ring-[var(--landing-border,#F5C4D0)]'
          : 'bg-slate-50 border-slate-200/90 focus-within:border-[var(--landing-primary,#B5123B)] focus-within:ring-1 focus-within:ring-[var(--landing-border,#F5C4D0)]'
          }`}
      >
        {/* Upload Button with ChatGPT-style Options Popup */}
        <div className="relative" ref={uploadMenuRef}>
          <button
            type="button"
            onClick={() => (showUploadMenu ? setShowUploadMenu(false) : withConsent(() => setShowUploadMenu(true)))}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${showUploadMenu
              ? 'bg-[var(--landing-secondary,#FCE8EE)] text-[var(--landing-primary,#B5123B)] ring-1 ring-[var(--landing-primary,#B5123B)]'
              : 'text-slate-500 hover:text-[var(--landing-primary,#B5123B)] hover:bg-[var(--landing-secondary,#FCE8EE)]'
              }`}
            title={tx("Upload medical report or image")}
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {/* ChatGPT-style Popup Menu */}
          {showUploadMenu && (
            <div
              className="absolute bottom-full left-0 mb-2 w-[min(20rem,calc(100vw-2rem))] bg-white rounded-2xl shadow-2xl border border-slate-200/95 p-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150"
              style={{
                boxShadow: '0 12px 36px -4px rgba(13, 92, 58, 0.22), 0 0 0 1px rgba(13, 92, 58, 0.08)'
              }}
            >
              <div className="px-2.5 py-1.5 border-b border-slate-100 flex items-center justify-between mb-1">
                <span className="text-[11px] font-black text-slate-800 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-[var(--landing-primary,#B5123B)]" />
                  <span>{t('chat', 'docChooser', 'Choose Document Type')}</span>
                </span>
                <button aria-label={tx("Close")}
                  type="button"
                  onClick={() => setShowUploadMenu(false)}
                  className="p-0.5 rounded-md hover:bg-slate-100 text-slate-500 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1">
                {/* Option 1: Documents & Lab Reports */}
                <button
                  type="button"
                  onClick={() => triggerFileInput('.pdf,.doc,.docx,.txt')}
                  className="w-full text-left p-2 rounded-xl hover:bg-[var(--landing-secondary,#FCE8EE)] flex items-center gap-2.5 transition-colors group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--landing-secondary,#FCE8EE)] text-[var(--landing-primary,#B5123B)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-800 group-hover:text-[var(--landing-primary,#B5123B)]">
                      {t('chat', 'docType1', 'Medical Documents & Reports')}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {t('chat', 'docType1Sub', 'PDF, DOCX, TXT (Lab reports, summaries)')}
                    </div>
                  </div>
                </button>

                {/* Option 2: Photos & Scans */}
                <button
                  type="button"
                  onClick={() => triggerFileInput('image/*')}
                  className="w-full text-left p-2 rounded-xl hover:bg-rose-50 flex items-center gap-2.5 transition-colors group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-rose-100 text-[#D81B60] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-800 group-hover:text-[#D81B60]">
                      {t('chat', 'docType2', 'Photos & Medical Images')}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {t('chat', 'docType2Sub', 'JPG, PNG, WebP (Prescriptions, skin, X-Rays)')}
                    </div>
                  </div>
                </button>

                {/* Option 3: Camera Capture */}
                <button
                  type="button"
                  onClick={handleStartCamera}
                  className="w-full text-left p-2 rounded-xl hover:bg-sky-50 flex items-center gap-2.5 transition-colors group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-800 group-hover:text-sky-800">
                      {t('chat', 'docType3', 'Camera / Scan Document')}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {t('chat', 'docType3Sub', 'Click photo of prescription or medicine')}
                    </div>
                  </div>
                </button>
              </div>

              <div className="mt-1.5 pt-1.5 border-t border-slate-100 px-2 text-[11px] text-slate-500">
                {safety.uploadNotice}
              </div>
            </div>
          )}
        </div>

        {/* Voice Search Button */}
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${isListening
            ? 'text-rose-600 bg-rose-50 animate-pulse ring-1 ring-rose-400'
            : 'text-slate-500 hover:text-[var(--landing-primary,#B5123B)] hover:bg-[var(--landing-secondary,#FCE8EE)]'
            }`}
          title={isListening ? tx("Listening... Click to stop") : tx("Voice search / speak query")}
        >
          <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce text-rose-600' : ''}`} />
        </button>

        {/* Text Input */}
        <input aria-label={isListening ? tx("Listening... Speak now...") : t('chat', 'placeholder', 'Type a health question...')}
          ref={inputRef}
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          data-chat-input
          onFocus={() => { if (typeof window !== 'undefined' && window.innerWidth < 768) setIsMaximized(true); }}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? tx("Listening... Speak now...") : t('chat', 'placeholder', 'Type a health question...')}
          className="flex-1 min-w-0 bg-transparent px-1.5 sm:px-2 py-1 text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
        />

        {/* WhatsApp Share Button */}
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex p-1.5 rounded-lg text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer shrink-0"
          title={tx("Share on WhatsApp")}
        >
          <WhatsAppIcon className="w-4 h-4" />
        </button>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={(!inputMessage.trim() && !attachedFile) || isTyping}
          className="px-2.5 sm:px-3 py-1.5 rounded-lg disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1 transition-all cursor-pointer shrink-0 shadow-xs hover:brightness-105"
          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
          title={tx("Send message")}
        >
          <span className="inline">{t('chat', 'sendBtn', 'Send')}</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1 px-1">
        <span>{safety.aiPii} {safety.underSearch}</span>
      </div>
    </div>
  );

  // Render Live Camera Viewfinder Modal
  const renderCameraModal = () => {
    if (!isCameraActive) return null;

    return (
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
        <div className="relative w-full max-w-md bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
          {/* Header */}
          <div className="px-4 py-3 bg-slate-800 text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold">{tx("Scan Prescription / Medical Document")}</span>
            </div>
            <button
              type="button"
              onClick={stopCamera}
              className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              title={tx("Close camera")}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Video Viewfinder */}
          <div className="relative aspect-4/3 bg-black flex items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />

            {/* Framing Box */}
            <div className="absolute inset-6 border-2 border-dashed border-emerald-400/70 rounded-2xl pointer-events-none flex items-end justify-center pb-2">
              <span className="text-[11px] text-white/90 bg-black/60 px-2.5 py-0.5 rounded-full backdrop-blur-xs font-medium">
                {tx("Align prescription or report in frame")}
              </span>
            </div>
          </div>

          {/* Shutter & Controls */}
          <div className="p-4 bg-slate-800/95 flex items-center justify-between px-6 border-t border-white/10">
            <button
              type="button"
              onClick={stopCamera}
              className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {tx("Cancel")}
            </button>

            {/* Circular Shutter Button */}
            <button
              type="button"
              onClick={capturePhoto}
              className="w-14 h-14 rounded-full bg-[var(--landing-secondary,#FCE8EE)]0 hover:bg-emerald-400 border-4 border-white flex items-center justify-center shadow-lg active:scale-95 transition-all cursor-pointer group"
              title={tx("Capture Photo")}
            >
              <Camera className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => {
                stopCamera();
                if (fileInputRef.current) {
                  fileInputRef.current.accept = 'image/*';
                  fileInputRef.current.setAttribute('capture', 'environment');
                  fileInputRef.current.click();
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors cursor-pointer"
              title={tx("Open file chooser")}
            >
              {tx("Browse")}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Overlays shared by the inline and floating layouts. Portalled so no parent can clip them.
  const renderOverlays = () => (
    <>
      {renderCameraModal()}
      <AiConsentModal
        open={consentOpen}
        onAccept={() => {
          setConsentOpen(false);
          const next = afterConsentRef.current;
          afterConsentRef.current = null;
          next?.();
        }}
        onDecline={() => {
          afterConsentRef.current = null;
          setConsentOpen(false);
        }}
      />
      {whatsappPreviewText !== null && createPortal(

        <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900">{tx("Share on WhatsApp — Preview")}</h3>
              <button
                type="button"
                onClick={() => setWhatsappPreviewText(null)}
                className="text-slate-500 hover:text-slate-700 cursor-pointer"
                aria-label={tx("Close preview")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-600">
              {tx("Review or edit the summary below before sharing. WhatsApp is not an emergency service.")}
            </p>
            <textarea aria-label={tx("Share on WhatsApp — Preview")}
              rows={6}
              value={whatsappPreviewText}
              onChange={(e) => setWhatsappPreviewText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--landing-primary,#B5123B)]"
            />
            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setWhatsappPreviewText(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {tx("Cancel")}
              </button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="px-3 py-1.5 rounded-lg border border-[var(--landing-border,#F5C4D0)] text-xs font-bold text-[var(--landing-primary,#B5123B)] hover:bg-[var(--landing-secondary,#FCE8EE)] cursor-pointer"
                >
                  {tx("Share via Device")}
                </button>
              )}
              <button
                type="button"
                onClick={confirmWhatsAppShare}
                className="px-3.5 py-1.5 rounded-lg bg-[var(--landing-primary,#B5123B)] hover:brightness-105 text-white text-xs font-bold cursor-pointer"
              >
                {tx("Share on WhatsApp")}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );

  // =========================================================================
  // 1. INLINE MODE: COMPACT, ELEGANT LANDING PAGE SECTION
  // =========================================================================
  if (inline) {
    const chatCard = (
      <div
        className={`w-full overflow-hidden flex flex-col ${isMaximized
          ? 'fixed inset-0 z-50 h-[100dvh] rounded-none bg-white md:static md:inset-auto md:z-auto md:rounded-2xl ' + (isDarkBoard ? 'md:h-[clamp(300px,74dvh,700px)] md:border md:shadow-md' : 'md:h-[clamp(340px,64dvh,540px)] md:border md:shadow-lg')
          : 'rounded-2xl ' + (isDarkBoard
            ? 'h-[clamp(300px,74dvh,700px)] border shadow-md'
            : 'h-[clamp(340px,64dvh,540px)] bg-white border shadow-lg')
          }`}
        style={{
          borderColor: 'var(--landing-border, #F5C4D0)',
          ...(isDarkBoard
            ? {
                background:
                  'linear-gradient(155deg, var(--landing-background, #FFF7F9) 0%, #FFFFFF 55%, var(--landing-secondary, #FCE8EE) 100%)',
              }
            : {}),
        }}
      >
        {/* Top Bar */}
        <div
          className="text-white px-3.5 py-2.5 flex items-center justify-between shrink-0 shadow-xs border-b border-white/15"
          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative w-7 h-7 rounded-lg bg-white/20 border border-white/25 flex items-center justify-center shrink-0 shadow-xs">
              <Stethoscope className="w-3.5 h-3.5 text-white" />
              <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-emerald-300 border border-white"></span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 leading-tight flex-wrap">
                <h3 className="text-xs font-black tracking-tight line-clamp-2">
                  {safety.aiName}
                </h3>
              </div>
              <p className="text-[11px] text-white/85 font-medium truncate">
                {categoryTitle || safety.aiBadge}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleClearChat}
              className="flex items-center gap-1 min-h-[36px] px-3 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold border border-white/20 transition-colors cursor-pointer"
              title={tx("Clear conversation")}
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>{t('chat', 'clear', 'Clear')}</span>
            </button>
            {onClose ? (
              <button
                type="button"
                aria-label={tx("Close Chatboard")}
                onClick={() => { setIsMaximized(false); onClose(); }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-white transition-colors cursor-pointer"
                title={tx("Close chatboard")}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : isMaximized ? (
              <button
                type="button"
                aria-label={tx("Minimize Chatboard")}
                onClick={() => setIsMaximized(false)}
                className="md:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-white transition-colors cursor-pointer"
                title={tx("Minimize chat")}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/10 text-white text-[11px] font-semibold border border-white/10">
                {t('chat', 'freeAccess', 'Free Access')}
              </span>
            )}
          </div>
        </div>

        {/* Message Stream */}
        {renderMessages()}

        {renderStarterActions()}

        {/* Input Bar */}
        {renderInputBar()}
      </div>
    );

    const shouldPortalMobile = isMaximized && isMobileViewport && typeof document !== 'undefined';

    if (compact) {
      return (
        <>
          {shouldPortalMobile ? (
            <>
              <div className="h-[clamp(300px,74dvh,700px)] md:hidden" aria-hidden="true" />
              {createPortal(chatCard, document.body)}
            </>
          ) : (
            chatCard
          )}
          {renderOverlays()}
        </>
      );
    }

    return (
      <section
        id="chat-assistant"
        className="py-6 sm:py-8 border-y scroll-mt-20"
        style={{
          background: 'linear-gradient(180deg, var(--landing-background, #FFF7F9) 0%, #FFFFFF 55%, var(--landing-background, #FFF7F9) 100%)',
          borderColor: 'var(--landing-border, #F5C4D0)',
        }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-3 sm:space-y-4">
          {/* Section Header */}
          <div className="text-center space-y-1">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold shadow-2xs"
              style={{
                backgroundColor: 'var(--landing-secondary, #FCE8EE)',
                borderColor: 'var(--landing-border, #F5C4D0)',
                color: 'var(--landing-primary, #B5123B)',
              }}
            >
              <Bot className="w-3 h-3" style={{ color: 'var(--landing-primary, #B5123B)' }} />
              <span>{safety.aiBadge}</span>
            </div>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight">
              {safety.aiTitle}
            </h2>

            <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
              {safety.aiSubtitle}
            </p>
          </div>

          {shouldPortalMobile ? (
            <>
              <div className="h-[clamp(420px,64dvh,540px)] md:hidden" aria-hidden="true" />
              {createPortal(chatCard, document.body)}
            </>
          ) : (
            chatCard
          )}
        </div>

        {/* Live Camera Modal */}
        {renderOverlays()}
      </section>
    );
  }

  // =========================================================================
  // 2. FLOATING POPUP MODE: FOR DASHBOARD & FLOATING TRIGGER
  // =========================================================================
  return (
    <>
      {/* Floating Trigger Button */}
      <div
        className="fixed right-3 sm:right-6 z-40 max-w-[calc(100vw-1.5rem)]"
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2 px-3.5 py-2.5 sm:px-5 sm:py-3.5 rounded-full text-white shadow-xl hover:shadow-2xl hover:brightness-105 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-white/25"
          style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
          aria-label={tx("Open Health AI Chatbot")}
          title={tx("Open Health2App Assistant")}
        >
          {/* Animated online ring */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[var(--landing-secondary,#FCE8EE)]0 border-2 border-white"></span>
          </span>

          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            {isOpen ? (
              <X className="w-4 h-4 text-white" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            )}
          </div>

          <span className="text-xs sm:text-sm font-black tracking-tight whitespace-nowrap">
            {isOpen ? t('chat', 'clear', 'Close') : t('chat', 'title', 'Health AI Chat')}
          </span>
        </button>
      </div>

      {/* Floating Modal Window */}
      {isOpen && (() => {
        const floatingWindow = (
        <div
          className={`fixed z-50 bg-white flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 ${isMaximized && isMobileViewport
            ? 'inset-0 w-full h-[100dvh] rounded-none md:inset-auto md:right-6 md:w-[min(410px,calc(100vw-1.5rem))] md:h-[min(540px,calc(100dvh-5.5rem))] md:rounded-3xl md:shadow-2xl md:border'
            : 'right-3 sm:right-6 w-[min(410px,calc(100vw-1.5rem))] h-[min(540px,calc(100dvh-5.5rem))] rounded-3xl shadow-2xl border'
            }`}
          style={{
            bottom: isMaximized && isMobileViewport ? undefined : 'max(4.5rem, calc(env(safe-area-inset-bottom) + 3.75rem))',
            borderColor: 'var(--landing-border, #F5C4D0)',
            boxShadow: '0 20px 50px -10px var(--landing-shadow-tint, rgba(181, 18, 59, 0.22))'
          }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 text-white flex items-center justify-between shrink-0 shadow-xs"
            style={{ background: 'var(--landing-cta-gradient, linear-gradient(135deg, #C81542 0%, #9E0E32 100%))' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center shrink-0">
                <Stethoscope className="w-4 h-4 text-white" />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-white"></span>
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs sm:text-sm font-black">Health2App™</span>
                </div>
                <div className="text-[11px] text-white/85 font-medium">
                  {safety.aiBadge}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClearChat}
                className="p-2.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
                title={tx("Clear conversation")}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => { setIsMaximized(false); setIsOpen(false); }}
                className="p-2 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
                title={tx("Close chat")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Context Banner */}
          {activeCategory && (
            <div className="px-3.5 py-1.5 bg-[var(--landing-secondary,#FCE8EE)] border-b border-[var(--landing-border,#F5C4D0)] text-[11px] font-semibold text-[var(--landing-primary,#B5123B)] flex items-center justify-between">
              <span className="truncate">{tx("Active Topic:")} {activeCategory.name}</span>
              <span className="text-[11px] text-slate-500">{tx("Contextual Mode")}</span>
            </div>
          )}

          {/* Message Stream */}
          {renderMessages()}

          {renderStarterActions()}

          {/* Input Bar */}
          {renderInputBar()}
        </div>
        );
        return isMaximized && isMobileViewport && typeof document !== 'undefined'
          ? createPortal(floatingWindow, document.body)
          : floatingWindow;
      })()}

      {/* Live Camera Modal */}
      {renderOverlays()}

    </>
  );
}
