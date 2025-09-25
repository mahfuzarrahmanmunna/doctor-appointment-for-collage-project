"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function DoctorsCard({ doctor }) {
  const router = useRouter();
  const { data: session } = useSession();

  const handleBookNow = () => {
    if (session) {
      router.push(`/doctor-profile-details/${doctor._id}`);
    } else {
      router.push("/login");
    }
  };

  return (
    <Card className="shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800">
      {/* Doctor Image */}
      <div className="relative w-full h-56">
        <img
          src={doctor.image || "https://starhospitalsproduction.s3.amazonaws.com/dZmAgKYV2eCfSV8tqxqzOxDYrEqmkfFrnoel3pVo.jpg"}
          alt={doctor.name}
          className="w-full h-full -mt-12"
        />
      </div>

      <CardContent className="p-4 text-center space-y-2">
        {/* Doctor Name */}
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate">
          {doctor.name}
        </h2>

        {/* Specialization */}
        <p className="text-sm text-gray-600 dark:text-gray-300 truncate">
          {doctor.specialization}
        </p>

        {/* Experience */}
        {doctor.experience && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Experience: {doctor.experience} years
          </p>
        )}

        {/* Book Now Button */}
        <Button
          onClick={handleBookNow}
          className="mt-3 w-full py-2 rounded-lg border border-green-600 text-green-600 bg-white hover:bg-green-600 hover:text-white transition-colors duration-300 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-green-600"
        >
          Book Now
        </Button>
      </CardContent>
    </Card>
  );
}
