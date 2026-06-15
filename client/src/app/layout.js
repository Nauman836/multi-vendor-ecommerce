import "../styles/globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/navbar/Navbar";
import UserProvider from "@/providers/UserProvider";
import ProtectRoute from "@/providers/ProtectRoute";

export const metadata = {
  title: "Multi Vendor E-Commerce",
  description: "A modern multi-vendor e-commerce platform (UI only)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <ProtectRoute>
          <UserProvider>
            {/* Toasts */}
            <Toaster position="top-right" />
            {/* Navbar */}
            <Navbar />
            {/* Main Content */}
            <main className="pt-16">{children}</main>
          </UserProvider>
        </ProtectRoute>
      </body>
    </html>
  );
}