import ContentContainer from "@/app/_components/common/ContentContainer";
import AppText from "@/app/_components/display/AppText";
import Patient from "@/app/_components/display/Patient";
import { patients } from "./data";

export default function Page() {
  return (
    <div>
      <ContentContainer>
        <AppText weight="semibold" size="lg">
          Liste de vos patients
        </AppText>
        <div className="mt-4 flex flex-col lg:grid grid-cols-2 gap-4">
          {patients.map((patient, idx) => (
            <Patient
              patient={patient.patient}
              address={patient.address}
              age={patient.age}
              createdAt={patient.createdAt}
              email={patient.email}
              phone={patient.phone}
              key={`patient-${idx}`}
            />
          ))}
        </div>
      </ContentContainer>
    </div>
  );
}
