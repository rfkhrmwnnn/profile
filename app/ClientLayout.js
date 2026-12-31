import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ClientLayout({ children }) {
  return (
    <>
      <a href="#content" className="skip">
        Lewati navigasi
      </a>
      <Navbar />
      <div id="content">{children}</div>
      <Footer />
    </>
  );
}
