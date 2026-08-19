import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CyberMatrixBackground from "@/components/CyberMatrixBackground";
import SpaceCyberCursor from "@/components/SpaceCyberCursor";

export const metadata = {
  title: "Aditya Krishna Prasad Venna | Full Stack & Systems Engineer",
  description:
    "Personal developer portfolio inspired by Nothing OS and Cyber-Minimalism with Chartreuse & Cyan matrix aesthetics. Specializing in Next.js, React, Node.js, and Machine Learning.",
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Tailwind CSS",
    "Software Engineer Portfolio",
    "Cyberpunk Minimalist",
    "Aditya Krishna Prasad Venna",
  ],
  authors: [{ name: "Aditya Krishna Prasad Venna", url: "https://github.com/Bashenger" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070709",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#070709] text-neutral-100 min-h-screen flex flex-col selection:bg-[#DFFF00]/25 selection:text-[#DFFF00]">
        {/* Interactive 3D Cyber Matrix Canvas */}
        <CyberMatrixBackground />

        {/* Space & Cyber Animated Cursor */}
        <SpaceCyberCursor />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-1 w-full relative z-10">{children}</main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
