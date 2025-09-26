"use client"
import React from "react";

import RegisterForm from "./components/RegisterForm";
// import Navbar from "@/components/Shared/NavBar/NavBar";
// import Footer from "@/components/Shared/Footer/Footer";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function RegisterPage() {
  const { data: session, status } = useSession();
  console.log(session)
  if (status === "loading") {
    return <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-green-500 border-dashed rounded-full animate-spin mb-4"></div>
      {/* Text */}
      <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>
    </div>
  }
  if (session) {
    redirect("/");
  }
  return (
    <>
      {/* <Navbar /> */}
      <section className=" mt-30 flex justify-center items-center">
        <RegisterForm />
      </section>
      {/* <Footer /> */}
    </>
  );
}
