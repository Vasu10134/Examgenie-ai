
import Navbar from "./Navigation.tsx"; 
import Footer from "./Footer.tsx"; 
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
