import { ReactElement, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useGoogleLogin } from "@react-oauth/google";
import { LogIn } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactElement;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const [user, setUser] = useState<any>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setShowLoginDialog(true);
    }
  }, []);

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
          setShowLoginDialog(false);
        })
        .catch(console.error);
    },
    onError: (error) => console.log("Login Failed", error),
  });

  if (!user) {
    return (
      <Dialog open={showLoginDialog} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <LogIn className="w-5 h-5" />
              Login Required
            </DialogTitle>
            <DialogDescription>
              You need to be logged in to access the test interface. Please login with your Google account to continue.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col gap-4 py-4">
            <Button onClick={() => login()} className="w-full">
              <LogIn className="w-4 h-4 mr-2" />
              Login with Google
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return children;
};

export default ProtectedRoute;