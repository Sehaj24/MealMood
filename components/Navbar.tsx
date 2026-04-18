import Link from "next/link";
import { useRouter } from "next/router";

type Props = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export default function Navbar({ darkMode, toggleDarkMode }: Props) {
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;

  return (
    <nav className="navbar">
      <Link href="/" className="navbar-brand">
        MealMood 🍔
      </Link>
      <div className="navbar-links">
        <Link href="/" className={isActive("/") ? "nav-link active" : "nav-link"}>Home</Link>
        <Link href="/search" className={isActive("/search") ? "nav-link active" : "nav-link"}>Search</Link>
        <Link href="/favourites" className={isActive("/favourites") ? "nav-link active" : "nav-link"}>Favourites</Link>
        <button className="theme-toggle" onClick={toggleDarkMode}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}