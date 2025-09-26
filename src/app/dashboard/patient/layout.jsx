"use client";

import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { redirect } from "next/navigation";
import Link from "next/link";

// Lucide Icons
import {
  LayoutDashboard,
  UserCog,
  Users,
  CalendarDays,
  CreditCard,
  FileText,
  Ambulance,
  LogOut,
  Home,
} from "lucide-react";

export default function DashboardLayout({ children }) {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === "loading") {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-green-500 border-dashed rounded-full animate-spin mb-4"></div>
        {/* Text */}
        <p className="text-gray-700 text-lg font-medium">
          Loading, please wait...
        </p>
      </div>
    );
  }

  if (!session) {
    redirect("/login");
  }

  if (session?.user?.role !== "Admin") {
    redirect("/");
  }

  const menuItems = [
    { label: "Overview", href: "/dashboard/patient", icon: LayoutDashboard },
    {
      label: "Bookings",
      href: "/dashboard/patient/booking",
      icon: CalendarDays,
    },
    {
      label: "Payments",
      href: "/dashboard/patient/payments",
      icon: CreditCard,
    },
    { label: "Doctors", href: "/dashboard/patient/doctors", icon: UserCog },
    { label: "Patients", href: "/dashboard/patient/patttt", icon: Users },
    {
      label: "Ambulance",
      href: "/dashboard/patient/ambulance",
      icon: Ambulance,
    },
    {
      label: "Back  Home",
      href: "/",
      icon: Home,
    },
  ];

  return (
    <main className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col fixed left-0 top-0 h-full p-4">
        <h2 className="text-2xl font-bold mb-6">🏥 DocNow Admin</h2>
        <ul className="space-y-2 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 p-2 rounded-lg transition text-[16px] font-semibold ${
                    isActive
                      ? "bg-blue-100 text-blue-600 font-medium"
                      : "hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Logout always bottom */}
        <div className="mt-auto">
          <button
            className="flex items-center gap-3 p-2 w-full text-left rounded-lg hover:bg-red-50 hover:text-red-600 transition"
            onClick={() => {
              signOut();
            }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Content */}
      <section className="flex-1 p-6 bg-gray-50 ml-64">{children}</section>
    </main>
  );
}
