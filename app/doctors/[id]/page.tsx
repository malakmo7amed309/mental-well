import { doctors } from "@/data/doctors";
import Link from "next/link";
import DoctorDetail from "@/components/DoctorDetail";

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
        <h1 className="text-2xl font-bold text-gray-800">Not found</h1>
        <Link href="/doctors" className="rounded-xl bg-[#2f7d6b] px-5 py-2 font-semibold text-white">Doctors</Link>
      </div>
    );
  }

  return <DoctorDetail doctor={doctor} />;
}
