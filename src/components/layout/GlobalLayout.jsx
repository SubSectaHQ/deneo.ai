import NavBar from './NavBar';
import Footer from './Footer';

export default function GlobalLayout({ children }) {
  return (
    <div className="min-h-screen bg-navy-deep relative overflow-x-hidden">
      <NavBar />
      <main className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}