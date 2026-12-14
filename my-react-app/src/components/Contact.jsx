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
      className="py-16 border-t border-[#E5DEC9] dark:border-[#26302B]"
    >
      <h2 className="text-3xl font-bold text-[#2E2620] dark:text-[#F6F2EA]">
        Get In Touch
      </h2>
      <p className="text-[#5C4F42] dark:text-[#B4C0B8] mt-2">
        Have a question or want to collaborate? Leave a note below.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-lg space-y-4">
        {error && (
          <p className="p-3 rounded-xl bg-[#F8E2DF] text-[#8C3B32] dark:bg-[#331E1C] dark:text-[#F2B8B0] text-sm">
            {error}
          </p>
        )}
        {submitted && (
          <p className="p-3 rounded-xl bg-[#E4EDE2] text-[#3B593F] dark:bg-[#1E2E24] dark:text-[#A8CBB0] text-sm">
            Thank you! Your message has been validated and sent.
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
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] focus:outline-none focus:border-[#5F7A61] dark:focus:border-[#A8CBB0]"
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
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] focus:outline-none focus:border-[#5F7A61] dark:focus:border-[#A8CBB0]"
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
            className="w-full px-4 py-2.5 rounded-xl border border-[#D4C9B0] dark:border-[#324039] bg-[#FFFDF9] dark:bg-[#1B221E] focus:outline-none focus:border-[#5F7A61] dark:focus:border-[#A8CBB0]"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#5F7A61] text-[#FAF6EE] dark:bg-[#8FB397] dark:text-[#131715] font-semibold hover:bg-[#4E6650] dark:hover:bg-[#A3C4AA] transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
