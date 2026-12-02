import { doctors } from "@/data/doctors";
import DoctorDetail from "@/components/DoctorDetail";
import DoctorNotFound from "@/components/DoctorNotFound";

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

  if (!doctor) return <DoctorNotFound />;

  return <DoctorDetail doctor={doctor} />;
}
