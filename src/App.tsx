import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

// এই কনফিগারেশনটি সেকশনগুলোকে নিচ থেকে ওপরে স্লাইড করে আনবে
const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 100, // অনেকটা নিচ থেকে আসবে
    scale: 0.95, // হালকা জুম-ইন ইফেক্ট দেবে
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2, // অ্যানিমেশন একটু দীর্ঘ করা হয়েছে যাতে চোখে পড়ে
      ease: [0.22, 1, 0.36, 1], // কাস্টম বেজিয়ার কার্ভ (খুবই স্মুথ)
    },
  },
};

function App() {
  return (
    <div className="dark relative min-h-screen bg-[#050505] text-white selection:bg-brand-purple/30 overflow-x-hidden">
      {/* ব্যাকগ্রাউন্ড লেয়ার */}
      <div className="fixed inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />
      <div className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-purple/20 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="fixed top-[30%] right-[-10%] w-[500px] h-[500px] bg-brand-pink/15 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10">
        <Navbar />

        <main className="container mx-auto px-4 pt-20">
          {/* প্রতিটি সেকশনে motion.section ব্যবহার করা হয়েছে */}
          {[
            { id: "home", component: <Hero /> },
            { id: "about", component: <About /> },
            { id: "skills", component: <Skills /> },
            { id: "projects", component: <Projects /> },
            { id: "contact", component: <Contact /> },
          ].map((section) => (
            <motion.section
              key={section.id}
              id={section.id}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false, // এটি true করলে শুধু একবার হবে, false করলে প্রতিবার স্ক্রলিংয়ে হবে
                amount: 0.15, // সেকশনটি ১৫% স্ক্রিনে আসলেই অ্যানিমেশন শুরু হবে
              }}
              className="py-20"
            >
              {section.component}
            </motion.section>
          ))}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
