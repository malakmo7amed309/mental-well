import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/data/doctors";

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-[#f5f8f6] py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-[#518d70] mb-12">
          Our Doctors
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >

              {/* Image */}
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover object"
                />
              </div>

              {/* Info */}
              <div className="p-5 text-center">

                <h2 className="text-xl font-bold text-gray-800">
                  {doctor.name}
                </h2>

                <p className="text-[#518d70] font-medium mt-1">
                  {doctor.specialty}
                </p>

                <Link
                  href={`/doctors/${doctor.id}`}
                  className="inline-block mt-4 bg-[#518d70] text-white px-6 py-3 rounded-lg hover:bg-[#3f6f59] transition"
                >
                  View Profile
                </Link>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}