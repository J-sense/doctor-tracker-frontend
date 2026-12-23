import SingleDoctorMain from "@/src/modules/doctor/SingleDoctorMain/SingleDoctorMain";
type Props = {
  params: Promise<{
    doctorId: string;
  }>;
};
export default async function SingleDoctor({ params }: Props) {
  const { doctorId } = await params;

  return (
    <div>
      <SingleDoctorMain doctorId={doctorId} />
    </div>
  );
}
