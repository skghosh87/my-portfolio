import React, { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact: React.FC = () => {
  // ফর্মের ডেটা টাইপ ডিফাইন করা
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Your message has been sent.");
    // এখানে আপনি EmailJS বা আপনার ব্যাকেন্ড API ইন্টিগ্রেট করতে পারেন
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" id="contact">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
        Contact Me
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* বাম পাশ: কন্টাক্ট ইনফো */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-brand-purple">
            Let's talk about everything!
          </h3>
          <p className="text-zinc-400 max-w-sm">
            Don't like forms? Send me an email or find me on social media.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-pink">
                <Mail size={24} />
              </div>
              <span>yourname@example.com</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-purple">
                <MapPin size={24} />
              </div>
              <span>Algiers, Algeria</span>
            </div>
          </div>
        </div>

        {/* ডান পাশ: কন্টাক্ট ফর্ম */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="bg-zinc-900/50 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="bg-zinc-900/50 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows={5}
            required
            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all"
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          ></textarea>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-purple to-brand-pink py-6 rounded-xl text-lg hover:scale-[1.02] transition-transform"
          >
            Send Message <Send className="ml-2 h-5 w-5" />
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
