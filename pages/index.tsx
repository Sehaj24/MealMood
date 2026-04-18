import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Props = { darkMode: boolean; toggleDarkMode: () => void };

export default function Home({ darkMode, toggleDarkMode }: Props) {
  return (
    <div className="page-container">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="hero">
        <div className="hero-box">
          <h1>Welcome to MealMood 🍽️</h1>
          <p>Find real recipes based on what you are craving, what ingredients you have, or what fits your diet.</p>
          <Link href="/search" className="cta-btn">Start Searching →</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}