import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Brain, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const storedUser = localStorage.getItem("user");
  const [user, setUser] = useState<any>(JSON.parse(storedUser) || null);
  const location = useLocation();

  const publicNavItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Categories", href: "/categories" },
    { label: "Exams", href: "/exams" },
  ];

  const privateNavItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/analytics" },
  ];

  const visibleNavItems = user
    ? [...publicNavItems, ...privateNavItems]
    : publicNavItems;

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      fetch("https://examgenie-backend.onrender.com/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ access_token: tokenResponse.access_token }),
      })
        .then((res) => res.json())
        .then((data) => {
          const userData = {
            _id: data.user._id,
            name: data.user.name,
            email: data.user.email,
            avatar: data.user.avatar,
            googleId: data.user.googleId,
            createdAt: data.user.createdAt,
            updatedAt: data.user.updatedAt,
            __v: data.user.__v,
            picture: data.user.picture || data.user.avatar
          };
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
        })
        .catch(console.error);
    },
    onError: (error) => console.log("Login Failed", error),
  });

  const logout = () => {
    fetch("https://examgenie-backend.onrender.com/auth/logout", {
      method: "POST",
      credentials: "include",
    })
      .then(() => {
        localStorage.removeItem("user");
        setUser(null);
      })
      .catch(console.error);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* 🔹 Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">TestGenius</span>
          </Link>

          {/* 🔹 Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {visibleNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`transition-colors duration-300 font-medium ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* 🔹 Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-2 pr-2">
                  {user.picture && (
                    <img
                      src={user.picture}
                      alt="avatar"
                      className="w-8 h-8 rounded-full border"
                    />
                  )}
                  <span className="text-sm text-muted-foreground font-medium">
                    {user.name}
                  </span>
                </div>
                <Button variant="ghost" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => login()}>
                  Login
                </Button>
                <Button variant="gradient">Get Started</Button>
              </>
            )}
          </div>

          {/* 🔹 Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* 🔹 Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gradient-secondary border-t border-border shadow-sm rounded-b-lg mt-1 px-6 py-4">
            <div className="flex flex-col gap-4">
              {visibleNavItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`
                      block font-medium text-base py-2 px-4 rounded-md border border-blue-500
                      transition-colors duration-200
                      ${isActive ? "text-blue-600" : "text-black hover:text-blue-600"}
                    `}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="border-t border-border pt-4 flex flex-col gap-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3">
                      {user.picture && (
                        <img
                          src={user.picture}
                          alt="avatar"
                          className="w-9 h-9 rounded-full border"
                        />
                      )}
                      <span className="text-sm text-muted-foreground font-medium">
                        {user.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      className="justify-start text-left"
                      onClick={logout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      className="justify-start text-left"
                      onClick={() => login()}
                    >
                      Login
                    </Button>
                    <Button variant="gradient" className="w-full">
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
