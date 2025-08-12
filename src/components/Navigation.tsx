import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Menu,
  X,
  Home,
  Layers,
  BadgeDollarSign,
  BookOpen,
  LayoutDashboard,
  BarChart2,
  Info,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const storedUser = localStorage.getItem("user");
  const [user, setUser] = useState<any>(JSON.parse(storedUser) || null);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  const publicNavItems = [
    { label: "Home", href: "/", icon: <Home className="w-5 h-5" /> },
    { label: "Features", href: "/features", icon: <Layers className="w-5 h-5" /> },
    { label: "Pricing", href: "/pricing", icon: <BadgeDollarSign className="w-5 h-5" /> },
    { label: "Categories", href: "/categories", icon: <BookOpen className="w-5 h-5" /> },
    { label: "Exams", href: "/exams", icon: <Brain className="w-5 h-5" /> },
    { label: "About", href: "/about", icon: <Info className="w-5 h-5" /> },
  ];

  const privateNavItems = [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Analytics", href: "/analytics", icon: <BarChart2 className="w-5 h-5" /> },
  ];

  const visibleNavItems = user
    ? [...publicNavItems, ...privateNavItems]
    : publicNavItems;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border" ref={menuRef}>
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
                  {(user.picture || user.avatar) && (
                    <img
                      src={user.picture || user.avatar}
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
          <div className="md:hidden bg-gradient-secondary border-t border-border shadow-sm rounded-b-lg mt-1 px-0 py-4">
            <div className="flex flex-col gap-2">
              {visibleNavItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-4 font-medium text-lg py-3 px-4 rounded-md
                      transition-colors duration-200
                      ${isActive ? "text-blue-600 bg-white" : "text-black hover:text-blue-600 hover:bg-white/20"}
                    `}
                  >
                    <span className="text-muted-foreground">{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}

              <div className="border-t border-border pt-4 px-4 flex flex-col gap-3 items-center text-center">
                {user ? (
                  <>
                    <div className="flex items-center gap-3">
                      {(user.picture || user.avatar) && (
                        <img
                          src={user.picture || user.avatar}
                          alt="avatar"
                          className="w-9 h-9 rounded-full border"
                        />
                      )}
                      <span className="text-base text-muted-foreground font-medium">
                        {user.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      className="justify-start text-left text-base"
                      onClick={logout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      className="justify-start text-left text-base"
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
