import EditDoctorForm from "@/src/modules/doctor/EditDoctorForm";

type Props = {
  params: Promise<{ doctorId: string }>;
};

export default async function EditDoctorPage({ params }: Props) {
  const { doctorId } = await params;

  return <EditDoctorForm doctorId={doctorId} />;
}
