import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.includes("@") ||
      form.message.trim().length < 10
    ) {
      setError(
        "Please enter your name, a valid email address, and a message (at least 10 characters)."
      );
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-16 border-t border-slate-200 dark:border-slate-800"
    >
      <h2 className="text-3xl font-bold">Get In Touch</h2>
      <p className="text-slate-600 dark:text-slate-400 mt-2">
        Have a question or want to collaborate? Send a message below.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-lg space-y-4">
        {error && (
          <p className="p-3 rounded-lg bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 text-sm">
            {error}
          </p>
        )}
        {submitted && (
          <p className="p-3 rounded-lg bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 text-sm">
            Thanks! Your message has been validated and sent.
          </p>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
