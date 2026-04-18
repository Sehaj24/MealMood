import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Props = { darkMode: boolean; toggleDarkMode: () => void };

export default function Favourites({ darkMode, toggleDarkMode }: Props) {
  return (
    <div className="page-container">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="hero">
        <div className="hero-box">
          <h1>Your Favourites ♥</h1>
          <p>Recipes you save will appear here. localStorage integration coming in Week 11!</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}