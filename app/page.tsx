"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send(text?: string) {
    const value = (text ?? input).trim();
    if (!value || loading) return;
    const next: Message[] = [...messages, { role: "user", content: value }];
    setMessages(next);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next }),
    });
    const data = await res.json();
    setMessages([...next, { role: "assistant", content: data.text }]);
    setLoading(false);
  }

  const suggestions = [
    { icon: "💰", text: "キャリアアップ助成金はいくら？" },
    { icon: "👶", text: "育休の助成金について教えて" },
    { icon: "📈", text: "業務改善助成金の条件は？" },
    { icon: "🎓", text: "人材開発支援助成金とは？" },
  ];

  return (
    <main className="mx-auto flex h-screen w-full max-w-3xl flex-col">
      <header className="border-b border-stone-200/80 bg-white/70 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm shadow-emerald-200">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-stone-900">
              助成金 FAQ アシスタント
            </h1>
            <p className="text-xs text-stone-500">
              厚生労働省の主要助成金をAIが回答
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Online
          </div>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-8"
        style={{
          background:
            "radial-gradient(1200px circle at 50% 0%, #ecfdf5 0%, #fafaf9 40%)",
        }}
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
                <span className="text-2xl">✨</span>
              </div>
              <h2 className="text-lg font-semibold text-stone-900">
                何について知りたいですか？
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                助成金の要件・金額・申請方法をAIが回答します
              </p>
            </div>
            <div className="grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
              {suggestions.map((s) => (
                <button
                  key={s.text}
                  onClick={() => send(s.text)}
                  className="group flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-left text-sm text-stone-700 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:shadow-md"
                >
                  <span className="text-lg">{s.icon}</span>
                  <span className="flex-1">{s.text}</span>
                  <svg
                    className="h-4 w-4 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`msg-enter flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.role === "assistant" && (
                  <div className="mr-3 mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xs font-semibold text-white">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${
                    m.role === "user"
                      ? "bg-gradient-to-br from-stone-900 to-stone-800 text-white rounded-br-sm"
                      : "bg-white text-stone-800 ring-1 ring-stone-200/80 rounded-bl-sm"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <div className="markdown">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="msg-enter flex justify-start">
                <div className="mr-3 mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xs font-semibold text-white">
                  AI
                </div>
                <div className="rounded-2xl rounded-bl-sm bg-white px-5 py-4 shadow-sm ring-1 ring-stone-200/80">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-stone-200/80 bg-white/70 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2 shadow-sm transition focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100">
          <input
            className="flex-1 bg-transparent py-2 text-[15px] text-stone-900 placeholder:text-stone-400 focus:outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="助成金について質問..."
            disabled={loading}
          />
          <button
            onClick={() => send()}
            disabled={loading || !input.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm transition hover:shadow-md hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
            aria-label="送信"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12 14-7-7 14-2-5-5-2z" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-stone-400">
          AI生成のため、正式な情報は
          <a
            href="https://www.mhlw.go.jp/"
            target="_blank"
            className="mx-1 text-emerald-600 hover:underline"
          >
            厚生労働省公式
          </a>
          をご確認ください
        </p>
      </div>
    </main>
  );
}
