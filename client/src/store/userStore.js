import { create } from "zustand";
import { persist } from "zustand/middleware";
import { logout } from "@/services/authService";

const userStore = create(
  persist(
    (set) => ({
      user: null,

      setUser: (user) => set({ user }),
      logout: () => {
        set({ user: null })
        logout()
      },
    }),
    {
      name: "user-store", // storage key in localStorage
      getStorage: () => localStorage, // default is localStorage, but you can switch to sessionStorage if needed
    }
  )
);

export default userStore;