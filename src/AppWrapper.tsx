// src/AppWrapper.tsx
import { useEffect } from "react";
import { useAppDispatch } from "./store/hooks";
import { setUser } from "./store/slices/authSlice";

const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    try {
      const parsedUser = storedUser ? JSON.parse(storedUser) : null;
      dispatch(setUser(parsedUser));
    } catch {
      dispatch(setUser(null));
    }
  }, []);

  return <>{children}</>;
};

export default AppWrapper;
