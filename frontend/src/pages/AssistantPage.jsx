import { useState } from "react";
import { FiSend } from "react-icons/fi";
import api from "../api/client";
import Card from "../components/ui/Card";

export default function AssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Describe the crop, visible symptoms, and how fast the issue is spreading. I'll return likely disease guidance and next actions.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (event) => {
    event.preventDefault();
    if (!question.trim() || loading) {
      return;
    }

    const userMessage = { role: "user", content: question.trim() };
    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const { data } = await api.post("/assistant", { question: userMessage.content });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `${data.answer}${data.related_diseases?.length ? ` Related diseases: ${data.related_diseases.join(", ")}.` : ""}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-5xl">
      <p className="text-sm text-slate-500 dark:text-slate-400">Farmer support</p>
      <h2 className="mt-2 text-3xl text-slate-900 dark:text-white">AI-style crop guidance assistant</h2>
      <div className="mt-8 space-y-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-3xl rounded-[1.75rem] px-5 py-4 text-sm leading-7 ${
              message.role === "assistant"
                ? "bg-slate-100/80 text-slate-700 dark:bg-white/5 dark:text-slate-200"
                : "ml-auto bg-slate-900 text-white dark:bg-brand-700"
            }`}
          >
            {message.content}
          </div>
        ))}
      </div>

      <form className="mt-6 flex flex-col gap-3 lg:flex-row" onSubmit={send}>
        <textarea
          className="input-shell min-h-32 flex-1"
          placeholder="Example: My tomato leaves have yellow edges, brown spots, and the problem spread after two rainy days."
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button className="btn-primary gap-2 self-start" disabled={loading} type="submit">
          {loading ? "Thinking..." : "Send"}
          <FiSend />
        </button>
      </form>
    </Card>
  );
}
