"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";

type Status = "idle" | "loading" | "success" | "error";

function Messaging({ children }: { children: ReactNode }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    const form = e.currentTarget;
    const submitted = new FormData(form);
    setStatus("loading");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(submitted)),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setStatus("success");
      const draft = new FormData(form);
      if (Array.from(submitted).every(([key, value]) => draft.get(key) === value)) {
        form.reset();
      }
    } catch (error) {
      setStatus("error");
      console.error("Error sending message:", error);
    }
  };

  return (
    <form
      action="/api/send-email"
      method="post"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 py-4 text-secondary md:gap-10 md:py-10"
    >
      <div className="flex flex-col gap-5 px-8 md:w-2/3 md:gap-10 md:px-10">
        <div className="flex flex-col gap-4 xl:flex-row xl:justify-between xl:gap-0">
          <div className="flex flex-col md:flex-row flex-nowrap">
            <label
              htmlFor={`${id}-name`}
              className="text-2xl md:text-4xl md:p-4 text-nowrap"
            >
              Name :
            </label>
            <div className="flex flex-col justify-center md:max-xl:min-w-0 md:max-xl:flex-1">
              <input
                id={`${id}-name`}
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                className="pl-2 text-xl md:text-3xl bg-transparent outline-none"
                required
              />
              <div className="w-full h-[2px] bg-secondary/50"></div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row flex-nowrap">
            <label
              htmlFor={`${id}-email`}
              className="text-2xl md:text-4xl md:p-4 text-nowrap"
            >
              Mail :
            </label>
            <div className="flex flex-col justify-center md:max-xl:min-w-0 md:max-xl:flex-1">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                className="pl-2 text-xl md:text-3xl bg-transparent outline-none"
                required
              />
              <div className="w-full h-[2px] bg-secondary/50"></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor={`${id}-message`} className="text-2xl md:text-4xl p-2">
            Message :
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            maxLength={5000}
            rows={10}
            className="grow pt-2 pl-2 text-xl md:text-3xl bg-transparent border-2 rounded-md outline-none border-secondary/50"
            required
          ></textarea>
        </div>

        {/* Honeypot : invisible et non focusable pour un humain */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 px-8 md:gap-x-4 md:px-10">
        <button
          type="submit"
          disabled={status === "loading"}
          aria-busy={status === "loading"}
          className={
            "box-border w-24 md:w-32 p-2 text-2xl md:text-4xl transition-all duration-300 border-2 text-background bg-secondary rounded-xl disabled:opacity-50" +
            (status !== "loading"
              ? " hover:border-secondary-dark hover:bg-background hover:text-secondary"
              : " cursor-wait")
          }
        >
          {status === "loading" ? (
            <span className="flex justify-center gap-1" aria-label="Sending">
              <span className="animate-bounce-dot">.</span>
              <span className="animate-bounce-dot">.</span>
              <span className="animate-bounce-dot">.</span>
            </span>
          ) : (
            "Send"
          )}
        </button>

        {children}

        {/* Annonce le résultat aux lecteurs d'écran */}
        <span
          role="status"
          aria-live="polite"
          className="col-span-full mt-2 empty:mt-0"
        >
          {status === "success" && "Thank you for your message!"}
          {status === "error" && (
            <span className="text-error">Failed to send</span>
          )}
        </span>
      </div>
    </form>
  );
}

export default Messaging;
