import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export function useAuthAction() {
  const { user } = useAppContext();
  const navigate = useNavigate();

  const performAction = (action: () => void, requireLoginModal?: () => void) => {
    if (user) {
      action();
    } else {
      if (requireLoginModal) {
        requireLoginModal();
      } else {
        navigate("/auth");
      }
    }
  };

  return { performAction, isAuthenticated: !!user };
}
