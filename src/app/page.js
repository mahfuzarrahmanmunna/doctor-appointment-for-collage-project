"use client"
import HomePage from "@/components/HomePage/HomePage";
// import Footer from "@/components/Shared/Footer/Footer";
// import Navbar from "@/components/Shared/NavBar/NavBar";
import { Button } from "@/components/ui/button"
import { useSession } from "next-auth/react";


export default function Home() {
  const { status } = useSession();
  if (status === "loading") {
    return <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-green-500 border-dashed rounded-full animate-spin mb-4"></div>
      {/* Text */}
      <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
    </div>
  }
  return (
    <div className="font-sans bg-background">
      {/* grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 */}
      {/* <Button variant="outline">Button</Button>
      <ModeToggle /> */}
      {/* <Navbar /> */}
      <HomePage></HomePage>
      {/* <Footer /> */}
    </div>
  );
}


