import { doctors } from "@/data/doctors";
import Image from "next/image";
import Link from "next/link";

export function generateStaticParams() {
  return doctors.map((d) => ({ id: String(d.id) }));
}

export const dynamicParams = false;

export default async function DoctorDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const doctor = doctors.find((d) => d.id === Number(id));

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1>Doctor Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white max-w-4xl w-full rounded-3xl shadow-xl overflow-hidden max-w-md mx-auto bg-white rounded-2xl shadow-lg p-4 items-center hover:scale-105 transition-transform duration-3 ">

        <div className="md:flex">




<div className=" items-center gap-4 ">

          {/* img*/}
          <div className="flex justify-left md:justify-start max-w-md mx-auto bg-white rounded-2xl shadow-lg p-4 items-center hover:scale-105 transition-transform duration-3 border ">
  <img
    src={doctor.image}
    alt={doctor.name}
    width={300}
    height={200}
    className="object-contain bg-gray-100"
  />
</div>



          {/* data*/}
          <div className="  md:w-2/3 p-8  ">


            <h1 className="text-left font-bold mt-4 mb-2">
              {doctor.name}
            </h1>

            <p className="text-[#518d70] font-semibold text-lg mb-4">
              {doctor.specialty}
            </p>

            <div className="space-y-3 text-gray-700">

              <p>
                <span className="font-semibold">Experience:</span>{" "}
                {doctor.experience}
              </p>

              <p>
                <span className="font-semibold">Languages:</span>{" "}
                {doctor.languages}
              </p>

              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {doctor.availability}
              </p>

            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">
                About Doctor
              </h2>

              <p className="text-gray-600 leading-7">
                {doctor.bio}
              </p>
            </div>



                <br></br>


            <Link
              href="/doctors"
              className=" inline-block text-[#518d70] text-sm hover:underline bg-[#518d70] text-white mt-10 px-6 py-3 rounded-lg  hover:bg-[#3f6f59]  transition"
            >
              ← Back to Doctors
            </Link>

            

          </div>

        </div>

      </div>

    </div>
    </div>
    
  );
}