'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Mascot3DCanvas, { type MascotMotionState } from '@/components/Mascot3DCanvas';
import {
  getAssistantReply,
  INITIAL_ASSISTANT_REPLY,
  INITIAL_SUGGESTIONS,
  type ChatActionLink,
  type ChatContext,
  type ChatSpecimenCard,
} from '@/lib/chat-assistant';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  bullets?: string[];
  card?: ChatSpecimenCard;
  actions?: ChatActionLink[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: INITIAL_ASSISTANT_REPLY.text,
  },
];

const emptySubscribe = () => () => {};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getMascotWidth(viewportWidth: number): number {
  return viewportWidth <= 680 ? 74 : 88;
}

function computeClampedPanelLeft(mascotX: number, viewportWidth: number): number {
  const mascotW = getMascotWidth(viewportWidth);
  const margin = viewportWidth <= 680 ? 12 : 16;
  const panelW = Math.min(396, viewportWidth - margin * 2);
  const mascotCenter = mascotX + mascotW * 0.5;
  return Math.round(
    clamp(mascotCenter - panelW * 0.5, margin, Math.max(margin, viewportWidth - panelW - margin))
  );
}

function HeaderMascotAvatar() {
  return (
    <svg width="26" height="26" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <path d="M36 16V8.5" stroke="#0C0C0C" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="36" cy="6.5" r="4.2" fill="#22c55e" stroke="#0C0C0C" strokeWidth="2.6" />
      <rect x="6" y="29" width="7" height="16" rx="3.5" fill="#0C0C0C" />
      <rect x="59" y="29" width="7" height="16" rx="3.5" fill="#0C0C0C" />
      <rect
        x="12"
        y="16"
        width="48"
        height="42"
        rx="15"
        fill="#FFFFFF"
        stroke="#0C0C0C"
        strokeWidth="3"
      />
      <rect x="18" y="26" width="36" height="24" rx="9" fill="#0C0C0C" />
      <rect x="25" y="32.5" width="5.5" height="7.5" rx="2.75" fill="#FFFFFF" />
      <rect x="41.5" y="32.5" width="5.5" height="7.5" rx="2.75" fill="#FFFFFF" />
      <path
        d="M32.5 43.5Q36 46.5 39.5 43.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12a8 8 0 1 0 2.3-5.65L4 8.5M4 4v4.5h4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ActionPill({
  action,
  index,
  pathname,
  onNavigateInternal,
}: {
  action: ChatActionLink;
  index: number;
  pathname: string;
  onNavigateInternal: () => void;
}) {
  const className = `chat-action-link${index > 0 ? ' is-secondary' : ''}`;

  if (action.download) {
    return (
      <a href={action.href} download={action.download} className={className}>
        <span>{action.label}</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  if (action.external || action.href.startsWith('mailto:')) {
    return (
      <a
        href={action.href}
        target={action.href.startsWith('mailto:') ? undefined : '_blank'}
        rel={action.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
        className={className}
      >
        <span>{action.label}</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  if (pathname === '/' && action.href.startsWith('/#')) {
    return (
      <a
        href={action.href.slice(1)}
        className={className}
        onClick={onNavigateInternal}
      >
        <span>{action.label}</span>
      </a>
    );
  }

  if (pathname === '/projects' && action.href.startsWith('/projects#')) {
    return (
      <a
        href={action.href.slice('/projects'.length)}
        className={className}
        onClick={onNavigateInternal}
      >
        <span>{action.label}</span>
      </a>
    );
  }

  return (
    <Link href={action.href} className={className} onClick={onNavigateInternal}>
      <span>{action.label}</span>
    </Link>
  );
}

export default function ChatAssistant() {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [panelLeft, setPanelLeft] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [chatContext, setChatContext] = useState<ChatContext>({});

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const counterRef = useRef(0);

  // Walking physics & 3D orientation refs (zero React re-renders during 60fps movement)
  const isOpenRef = useRef(false);
  const xPosRef = useRef<number | null>(null);
  const targetXRef = useRef<number | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const motionRef = useRef<MascotMotionState>({
    vx: 0,
    isWalking: false,
    walkPhase: 0,
    lookX: 0,
    lookY: 0.15,
    isHovered: false,
    isOpen: false,
  });

  useEffect(() => {
    isOpenRef.current = isOpen;
    motionRef.current.isOpen = isOpen;
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  // Horizontal bottom-of-screen cursor-following locomotion loop
  useEffect(() => {
    if (!isHydrated) return;

    const getBounds = () => {
      const vw = window.innerWidth;
      const mascotW = getMascotWidth(vw);
      const margin = vw <= 680 ? 10 : 18;
      return {
        vw,
        vh: window.innerHeight,
        mascotW,
        minX: margin,
        maxX: Math.max(margin, vw - mascotW - margin),
      };
    };

    const initBounds = getBounds();
    if (xPosRef.current === null) {
      xPosRef.current = initBounds.maxX;
      targetXRef.current = initBounds.maxX;
    }

    if (launcherRef.current) {
      launcherRef.current.style.transform = `translate3d(${Math.round(xPosRef.current)}px, 0, 0)`;
    }

    const updateLookAngles = (clientX: number, clientY: number) => {
      const { vh, mascotW } = getBounds();
      const currentX = xPosRef.current ?? initBounds.maxX;
      const mascotCenterX = currentX + mascotW * 0.5;
      const mascotCenterY = vh - 54;
      motionRef.current.lookX = clamp((clientX - mascotCenterX) / 280, -1, 1);
      motionRef.current.lookY = clamp((mascotCenterY - clientY) / 360, -0.35, 1);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      pointerPosRef.current = { x: event.clientX, y: event.clientY };
      updateLookAngles(event.clientX, event.clientY);

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion || isOpenRef.current || motionRef.current.isHovered) {
        return;
      }

      const { minX, maxX, vh, mascotW } = getBounds();
      const targetEl = event.target instanceof Element ? event.target : null;
      const isOverPageControlNearBottom =
        event.clientY > vh - 140 &&
        Boolean(
          targetEl &&
            !targetEl.closest('.chat-mascot-btn') &&
            targetEl.closest('button, a, input, select, textarea, label, [role="button"]')
        );

      if (isOverPageControlNearBottom) {
        // Politely avoid walking underneath a bottom-of-page button the user is interacting with
        const currentX = xPosRef.current ?? maxX;
        const currentCenter = currentX + mascotW * 0.5;
        if (Math.abs(event.clientX - currentCenter) < 88) {
          const stepAside =
            event.clientX + 110 <= maxX + mascotW * 0.5
              ? event.clientX + 100 - mascotW * 0.5
              : event.clientX - 100 - mascotW * 0.5;
          targetXRef.current = clamp(stepAside, minX, maxX);
        }
        return;
      }

      targetXRef.current = clamp(event.clientX - mascotW * 0.5, minX, maxX);
    };

    const handleResize = () => {
      const { vw, minX, maxX } = getBounds();
      if (xPosRef.current !== null) {
        xPosRef.current = clamp(xPosRef.current, minX, maxX);
        if (launcherRef.current) {
          launcherRef.current.style.transform = `translate3d(${Math.round(xPosRef.current)}px, 0, 0)`;
        }
        if (isOpenRef.current) {
          setPanelLeft(computeClampedPanelLeft(xPosRef.current, vw));
        }
      }
      if (targetXRef.current !== null) {
        targetXRef.current = clamp(targetXRef.current, minX, maxX);
      }
    };

    let rafId = 0;
    let lastTime = performance.now();

    const stepPhysics = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const { minX, maxX } = getBounds();
      const currentX = xPosRef.current ?? maxX;
      const targetX = targetXRef.current ?? currentX;
      const diff = targetX - currentX;

      const shouldHoldStill =
        reducedMotion || isOpenRef.current || motionRef.current.isHovered || Math.abs(diff) <= 6;

      if (shouldHoldStill) {
        motionRef.current.vx *= Math.pow(0.0008, dt);
        if (Math.abs(motionRef.current.vx) < 10) {
          motionRef.current.vx = 0;
          motionRef.current.isWalking = false;
        }
      } else {
        const maxSpeed = 240;
        const desiredVx =
          Math.sign(diff) * Math.min(maxSpeed, Math.max(52, Math.abs(diff) * 2.5));
        motionRef.current.vx += (desiredVx - motionRef.current.vx) * Math.min(1, dt * 8.5);
        motionRef.current.isWalking = Math.abs(motionRef.current.vx) > 12;
      }

      if (Math.abs(motionRef.current.vx) > 0.5) {
        const nextX = clamp(currentX + motionRef.current.vx * dt, minX, maxX);
        xPosRef.current = nextX;
        motionRef.current.walkPhase += Math.abs(motionRef.current.vx) * dt * 0.082;

        if (launcherRef.current) {
          launcherRef.current.style.transform = `translate3d(${Math.round(nextX)}px, 0, 0)`;
        }

        if (pointerPosRef.current) {
          updateLookAngles(pointerPosRef.current.x, pointerPosRef.current.y);
        }
      }

      rafId = window.requestAnimationFrame(stepPhysics);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    rafId = window.requestAnimationFrame(stepPhysics);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [isHydrated]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [isOpen, messages, isTyping]);

  const syncPanelPosition = useCallback(() => {
    const vw = window.innerWidth;
    const mascotW = getMascotWidth(vw);
    const fallbackX = Math.max(12, vw - mascotW - 18);
    const currentX = xPosRef.current ?? fallbackX;
    setPanelLeft(computeClampedPanelLeft(currentX, vw));
  }, []);

  const openChat = () => {
    syncPanelPosition();
    setIsOpen(true);
    window.requestAnimationFrame(() => {
      if (window.innerWidth > 680) {
        inputRef.current?.focus({ preventScroll: true });
      }
    });
  };

  const closeChat = (restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        launcherRef.current?.focus({ preventScroll: true });
      });
    }
  };

  const handleToggle = () => {
    if (isOpen) {
      closeChat(false);
    } else {
      openChat();
    }
  };

  const handleReset = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsTyping(false);
    setMessages(INITIAL_MESSAGES);
    setSuggestions(INITIAL_SUGGESTIONS);
    setChatContext({});
    setInputValue('');
    inputRef.current?.focus({ preventScroll: true });
  };

  const submitQuestion = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isTyping) return;

    counterRef.current += 1;
    const userMsgId = `user-${counterRef.current}`;
    const assistantMsgId = `assistant-${counterRef.current}`;

    const userMessage: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text: trimmed,
    };

    const reply = getAssistantReply(trimmed, chatContext);

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setChatContext(reply.nextContext);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const appendReply = () => {
      replyTimerRef.current = null;
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: 'assistant',
          text: reply.text,
          bullets: reply.bullets,
          card: reply.card,
          actions: reply.actions,
        },
      ]);
      setSuggestions(reply.suggestions);
    };

    if (prefersReducedMotion) {
      appendReply();
    } else {
      setIsTyping(true);
      replyTimerRef.current = window.setTimeout(appendReply, 210);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuestion(inputValue);
  };

  const handleInternalLinkClick = () => {
    if (window.innerWidth <= 680) {
      setIsOpen(false);
    }
  };

  if (!isHydrated) {
    return null;
  }

  return (
    <aside
      className="chat-widget"
      aria-label="Asisten chat portofolio"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.stopPropagation();
          closeChat(true);
        }
      }}
    >
      {isOpen && (
        <section
          id="portfolio-chat-panel"
          className="chat-panel"
          aria-label="Percakapan dengan Asisten Rafli"
          style={panelLeft !== null ? { left: `${panelLeft}px`, right: 'auto' } : undefined}
        >
          <header className="chat-header">
            <div className="chat-header-identity">
              <span className="chat-avatar-badge" aria-hidden="true">
                <HeaderMascotAvatar />
              </span>
              <div className="chat-header-titles">
                <h2 className="chat-header-title">Asisten Rafli</h2>
                <span className="chat-header-status">
                  <span className="chat-status-indicator" aria-hidden="true" />
                  <span>Asisten AI Portofolio</span>
                </span>
              </div>
            </div>

            <div className="chat-header-actions">
              {messages.length > 1 && (
                <button
                  type="button"
                  className="chat-icon-btn"
                  onClick={handleReset}
                  aria-label="Reset percakapan"
                  title="Reset percakapan"
                >
                  <ResetIcon />
                </button>
              )}
              <button
                type="button"
                className="chat-icon-btn"
                onClick={() => closeChat(true)}
                aria-label="Tutup asisten chat"
                title="Tutup"
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div
            className="chat-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-msg ${
                  message.role === 'user' ? 'chat-msg-user' : 'chat-msg-assistant'
                }`}
              >
                <span className="chat-msg-meta">
                  {message.role === 'user' ? 'Anda' : 'Asisten Rafli'}
                </span>
                <div className="chat-bubble">
                  <div className="chat-paragraphs">
                    {message.text.split('\n\n').map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {message.card && (
                    <div className="chat-specimen-card">
                      <span className="chat-specimen-eyebrow">
                        {message.card.eyebrow}
                      </span>
                      <strong className="chat-specimen-title">
                        {message.card.title}
                      </strong>
                      <p className="chat-specimen-desc">
                        {message.card.description}
                      </p>
                      {message.card.tags && message.card.tags.length > 0 && (
                        <div className="chat-specimen-tags">
                          {message.card.tags.map((tag) => (
                            <span key={tag} className="chat-specimen-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {message.bullets && message.bullets.length > 0 && (
                    <ul className="chat-bullet-list">
                      {message.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {message.actions && message.actions.length > 0 && (
                    <div className="chat-actions">
                      {message.actions.map((action, index) => (
                        <ActionPill
                          key={`${action.label}-${action.href}`}
                          action={action}
                          index={index}
                          pathname={pathname}
                          onNavigateInternal={handleInternalLinkClick}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-msg chat-msg-assistant">
                <span className="chat-msg-meta">Asisten Rafli</span>
                <div className="chat-typing" aria-label="Asisten sedang menyiapkan jawaban">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {suggestions.length > 0 && (
            <div
              className="chat-suggestions"
              role="group"
              aria-label="Pertanyaan cepat yang disarankan"
            >
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="chat-chip"
                  disabled={isTyping}
                  onClick={() => submitQuestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form className="chat-composer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Tanya proyek, skill, CV, kontak…"
              aria-label="Tulis pertanyaan untuk asisten portofolio"
              maxLength={240}
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Kirim pertanyaan"
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`chat-mascot-btn${isOpen ? ' is-open' : ''}`}
        onClick={handleToggle}
        onPointerEnter={() => {
          motionRef.current.isHovered = true;
        }}
        onPointerLeave={() => {
          motionRef.current.isHovered = false;
        }}
        onFocus={() => {
          motionRef.current.isHovered = true;
        }}
        onBlur={() => {
          motionRef.current.isHovered = false;
        }}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'portfolio-chat-panel' : undefined}
        aria-label={
          isOpen
            ? 'Tutup asisten chat portofolio'
            : 'Buka asisten chat portofolio'
        }
        title={isOpen ? 'Tutup Asisten AI' : 'Klik maskot untuk chat'}
      >
        <Mascot3DCanvas motionRef={motionRef} />
        <span className="mascot-speech-badge" aria-hidden="true">
          {isOpen ? (
            <CloseIcon />
          ) : (
            <span className="mascot-speech-dots">
              <span />
              <span />
              <span />
            </span>
          )}
        </span>
      </button>
    </aside>
  );
}
