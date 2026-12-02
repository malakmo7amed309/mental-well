import { doctors } from "@/data/doctors";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Languages, Stethoscope } from "lucide-react";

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
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f5f8f6] px-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Doctor not found</h1>
        <Link href="/doctors" className="rounded-xl bg-[#2f7d6b] px-5 py-2 font-semibold text-white">Back to doctors</Link>
      </div>
    );
  }

  const facts = [
    { icon: Stethoscope, label: "Experience", value: doctor.experience },
    { icon: Languages, label: "Languages", value: doctor.languages },
    { icon: CalendarDays, label: "Availability", value: doctor.availability },
  ];

  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/doctors" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#276a5a] hover:underline">
          <ArrowLeft size={16} /> Back to doctors
        </Link>

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-black/5">
          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[240px_1fr]">
            <div className="mx-auto w-full max-w-[240px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-100">
                <Image src={doctor.image} alt={doctor.name} fill sizes="240px" className="object-cover object-top" />
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-800">{doctor.name.trim()}</h1>
              <p className="mt-1 text-lg font-semibold text-[#276a5a]">{doctor.specialty}</p>

              <dl className="mt-5 space-y-3 border-t border-gray-100 pt-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 text-sm">
                    <Icon size={16} className="mt-0.5 shrink-0 text-[#276a5a]" />
                    <dt className="w-24 shrink-0 font-semibold text-gray-500">{label}</dt>
                    <dd className="text-gray-800">{value}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mt-7 text-base font-bold text-gray-800">About</h2>
              <ul className="mt-2 space-y-2">
                {doctor.bio.map((line, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-6 text-gray-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7d6b]/60" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 bg-[#fafbfa] px-6 py-4 text-center text-xs text-gray-500 sm:px-8">
            Sample profile for this demo. These doctors are not real practitioners, and no appointment is booked here.
          </div>
        </div>
      </div>
    </div>
  );
}
