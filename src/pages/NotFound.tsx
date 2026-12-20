import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GoldButton } from "../components/ui";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-5 py-32 text-center">
      <motion.div
        initial={{ rotate: -8, scale: 0.8, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="text-7xl mb-4"
      >
        🔥🍕
      </motion.div>
      <h1 className="font-serif-i text-5xl text-fg">This One's Overbaked.</h1>
      <p className="text-muted mt-3">There's no page here — it must've fallen off the peel. Let's get you back to something fresh.</p>
      <Link to="/" className="inline-block mt-8">
        <GoldButton>Back to the Oven →</GoldButton>
      </Link>
    </div>
  );
}
