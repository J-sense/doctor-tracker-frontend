import SinglePatientPage from "@/src/modules/patient/singlePatient/SinglePatientPage";
import React from "react";
type Props = {
  params: Promise<{
    patientId: string;
  }>;
};
const SinglePatient = async ({ params }: Props) => {
  const { patientId } = await params;
  console.log(patientId);
  return (
    <div>
      <SinglePatientPage patientId={patientId} />
    </div>
  );
};

export default SinglePatient;
