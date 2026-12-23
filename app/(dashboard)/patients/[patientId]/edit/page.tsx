import EditPatientForm from "@/src/modules/patient/EditPatientForm";

type Props = {
  params: Promise<{ patientId: string }>;
};

export default async function EditPatientPage({ params }: Props) {
  const { patientId } = await params;

  return <EditPatientForm patientId={patientId} />;
}
