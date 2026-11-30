import { useState, useRef, useEffect } from "react";
import { api } from "../services/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const WELCOME_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm Readscape AI, your personal reading companion. I can help you discover books, find recommendations, and reach your reading goals!"
};

const SUGGESTIONS = [
  "Recommend a mystery book",
  "How can I read more consistently?",
  "Help me set a reading goal"
];

export default function ReadscapeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    WELCOME_MESSAGE
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth"
      });
    }
  }, [messages, loading, isOpen]);

  async function sendMessage(text = input) {
    const question = text.trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question }
    ]);

    setInput("");
    setLoading(true);

    try {
  
const history = messages
  .slice(1)
  .slice(-12)
  .map((message) => ({
    role: message.role,
    content: message.content.slice(0, 2000)
  }));

const result = await api("/chat", {
  method: "POST",
  body: JSON.stringify({
    message: question,
    history
  })
});


      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            result.reply || "I couldn't generate a response."
        }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            error.message ||
            "Something went wrong. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="readscape-chatbot">
      {!isOpen ? (
        <button
          type="button"
          className="chatbot-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open Readscape AI"
        >
          <svg
  width="22"
  height="22"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#E8DCC6"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
>
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
</svg>
          <span>Ask Readscape AI</span>
        </button>
      ) : (
        <section
          className="chatbot-window"
          aria-label="Readscape AI chatbot"
        >
          <header className="chatbot-header">
            <div className="chatbot-heading">
              <span className="chatbot-avatar">✦</span>

              <div>
                <h2>Readscape AI</h2>
                <p>Your personal reading companion</p>
              </div>
            </div>

            <button
              type="button"
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </header>

          <div
            className="chatbot-messages"
            role="log"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === "user"
                    ? "chat-message chat-message-user"
                    : "chat-message chat-message-ai"
                }
              >
                
{message.role === "assistant" ? (
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {message.content}
  </ReactMarkdown>
) : (
  message.content
)}

              </div>
            ))}

            {loading && (
              <div className="chat-message chat-message-ai">
                Readscape AI is thinking...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="chatbot-suggestions">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            className="chatbot-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder="Ask about books or reading..."
              maxLength={1000}
              disabled={loading}
              aria-label="Message Readscape AI"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
