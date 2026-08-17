// "use client";

// import { useState } from "react";

// export default function ContactForm() {
//   const [status, setStatus] = useState<"idle" | "sent">("idle");

//   function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     // TODO: connect this to an email service (e.g. Resend, Formspree)
//     // or an API route at app/api/contact/route.ts
//     setStatus("sent");
//   }

//   if (status === "sent") {
//     return (
//       <p className="rounded-md border border-accent/40 bg-accent/10 p-4 text-accent">
//         Thanks — your message has been noted. I'll get back to you soon.
//       </p>
//     );
//   }

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//       <div>
//         <label className="mb-1 block font-mono text-xs text-muted">Name</label>
//         <input
//           required
//           type="text"
//           className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
//         />
//       </div>

//       <div>
//         <label className="mb-1 block font-mono text-xs text-muted">Email</label>
//         <input
//           required
//           type="email"
//           className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
//         />
//       </div>

//       <div>
//         <label className="mb-1 block font-mono text-xs text-muted">Message</label>
//         <textarea
//           required
//           rows={5}
//           className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
//         />
//       </div>

//       <button
//         type="submit"
//         className="mt-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
//       >
//         Send Message
//       </button>
//     </form>
//   );
// }




"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "3ab839d1-490d-4fe8-9773-ea4d2cde343b"); // paste your Web3Forms key

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="rounded-md border border-accent/40 bg-accent/10 p-4 text-accent">
        Thanks — your message has been sent. I'll get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="mb-1 block font-mono text-xs text-muted">Name</label>
        <input
          required
          name="name"
          type="text"
          className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs text-muted">Email</label>
        <input
          required
          name="email"
          type="email"
          className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-xs text-muted">Message</label>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none focus:border-accent"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong — please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}