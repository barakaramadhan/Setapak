import React, { useState, useEffect, useRef } from "react";
import OutlineButton from "../../../components/ui/OutlineButton";
import InputAll from "../../../components/ui/InputAll";

function AiChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatRef = useRef(null);

  // scroll ke paling bawah setiap ada pesan baru
  useEffect(() => {
    chatRef.current.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { sender: "user", text: input },
      { sender: "ai", text: "Ini jawaban dummy dari Setapak." },
    ]);
    setInput("");
  };

  return (
    <section className="px-44 h-screen flex flex-col justify-between">
      {/* area yang bisa di-scroll */}
      <div
        ref={chatRef}
        data-lenis-prevent
        className="hide-scrollbar flex-1 min-h-0 overflow-y-auto pt-14"
      >
        {/* bagian icon */}
        <div className="w-12 h-12 rounded-full bg-dark-blue text-white flex items-center justify-center text-2xl">
          <i className="fi fi-rr-sparkles pt-1"></i>
        </div>
        {/* nnti menggunakan dummy */}
        <h1 className="font-jakarta font-bold text-2xl text-black pt-4">
          Good morning, Izzamnuddin! Where are we heading next?
        </h1>

        {/* bagian pesan */}
        <div className="flex flex-col gap-3 py-6">
          {messages.map((message, index) => (
            <p
              key={index}
              className={`max-w-[70%] px-4 py-3 rounded-2xl font-jakarta ${
                message.sender === "user"
                  ? "self-end bg-arctic-blue text-white"
                  : "self-start bg-white border border-grey-label text-black"
              }`}
            >
              {message.text}
            </p>
          ))}
        </div>
      </div>

      {/* bagian input chat */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-3">
          <OutlineButton
            title="Plan a trip to Japan"
            className="px-3 py-2 border border-grey-label text-black font-normal"
          />
          <OutlineButton
            title="Explore hidden gems in Bali"
            className="px-3 py-2 border border-grey-label text-black font-normal"
          />
          <OutlineButton
            title="7 days in Europe"
            className="px-3 py-2 border border-grey-label text-black font-normal"
          />
        </div>

        <div className="relative mt-4">
          <InputAll
            type="text"
            placeholder="Ask Setapak"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="w-full py-5 pl-5 pr-16 rounded-2xl border border-grey-label bg-white placeholder:text-grey-label placeholder:font-normal"
          />
          <button
            type="button"
            aria-label="Kirim"
            onClick={handleSend}
            className="absolute right-5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-arctic-blue text-white flex items-center justify-center cursor-pointer"
          >
            <i className="fi fi-rr-arrow-small-up text-xl flex"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

export default AiChat;