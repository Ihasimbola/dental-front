import ContentContainer from "@/app/_components/common/ContentContainer";
import ContentTitle from "@/app/_components/common/ContentTitle";
import AppText from "@/app/_components/display/AppText";
import Teeth, { teeth, teethPerQuadrant } from "@/app/_components/teeth";
import { Plus, User } from "lucide-react";
import { getDiagnostic } from "./data";
import DiagnosticItem from "@/app/_components/pages/patients/consultation/DiagnosticItem";
import TreatementItem from "@/app/_components/pages/patients/consultation/TreatementItem";
import Link from "next/link";
import { AppButton } from "@/components/ui/button";

type Props = {};

async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const teethDiagnostic = getDiagnostic(Number(id))!;

  return (
    <ContentContainer>
      <div className="xl:flex items-start justify-between">
        <ContentTitle
          title="Consultation"
          description="Regarder, editer ou supprimer le resultat de la consultation faite pour un patient."
        />

        <div className="mt-5 xl:mt-0">
          <AppText className="underline" weight="semibold" size="lg">
            Patient
          </AppText>
          <div className="flex gap-3 mt-2 items-center border border-gray3 p-3 rounded-md w-fit bg-slate-100/50">
            <User />
            <div>
              <AppText weight="bold">Ihasimbola Andriamihary</AppText>
              <AppText weight="light">23 ans</AppText>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <AppText className="underline" weight="semibold" size="lg">
          Illustration des dents du patient
        </AppText>
      </div>

      <div className="mt-5 xl:mt-0 flex gap-4 max-w-screen overflow-x-auto py-4">
        <div>
          <div className="flex flex-col xl:flex-row ml-2">
            <div className="flex items-center">
              {teethPerQuadrant[0]
                .slice()
                .reverse()
                .map((teethName, idx) => (
                  <div>
                    <Teeth
                      name={teethName as any}
                      width="74"
                      height="74"
                      key={"Q1" + teethName}
                      teethDiagnostic={teethDiagnostic}
                      teethName={teethName}
                    />
                  </div>
                ))}
            </div>

            <div className="flex items-center">
              {teethPerQuadrant[1].map((teethName, idx) => (
                <div>
                  <Teeth
                    name={teethName}
                    width="74"
                    height="74"
                    key={"Q2" + teethName}
                    teethDiagnostic={teethDiagnostic}
                    teethName={teethName}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col xl:flex-row mt-8 ml-2">
            <div className="flex items-center">
              {teethPerQuadrant[3]
                .slice()
                .reverse()
                .map((teethName, idx) => (
                  <div>
                    <Teeth
                      name={teethName}
                      width="74"
                      height="74"
                      key={"Q4" + teethName}
                      teethDiagnostic={teethDiagnostic}
                      teethName={teethName}
                    />
                  </div>
                ))}
            </div>

            <div className="flex items-center">
              {teethPerQuadrant[2].map((teethName, idx) => (
                <div>
                  <Teeth
                    name={teethName}
                    width="74"
                    height="74"
                    key={"Q3" + teethName}
                    teethDiagnostic={teethDiagnostic}
                    teethName={teethName}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 min-w-[198px]">
          <div className="flex gap-2 items-center">
            <div className="bg-yellow rounded-full w-4 h-4"></div>
            <AppText weight="light" size="lg">
              Dents diagnostiqué
            </AppText>
          </div>
          <div className="flex gap-2 items-center">
            <div className="bg-green rounded-full w-4 h-4"></div>
            <AppText weight="light" size="lg">
              Traitement fini
            </AppText>
          </div>
          <div className="flex gap-2 items-center">
            <div className="bg-black rounded-xs w-4 h-4"></div>
            <AppText weight="light" size="lg">
              Dents arraché
            </AppText>
          </div>
        </div>
      </div>

      <div className="mt-5 mb-5 xl:flex gap-4">
        <div className="border border-gray3 rounded-lg py-3 px-4 flex-[0.5] max-h-[510px] overflow-y-auto">
          <AppText as="h3" weight="semibold" className="underline" size="lg">
            Diagnostics
          </AppText>
          <div className="flex flex-col gap-1 mt-2">
            <DiagnosticItem diagName="Carie dentaire" />
            <DiagnosticItem diagName="Malposition dentaire" />
          </div>
          <Link href={`${id}/add-diagnostic`} className="mt-2 inline-block">
            <AppButton>
              <Plus size="16px" />
              Ajouter un diagnostic
            </AppButton>
          </Link>
        </div>

        <div className="border border-gray3 rounded-lg py-3 px-4 mt-5 xl:mt-0 flex-1 max-h-[510px] overflow-y-auto">
          <AppText as="h3" weight="semibold" className="underline" size="lg">
            Traitements
          </AppText>
          <div className="mt-2 flex flex-col gap-2">
            <TreatementItem
              createdAt={new Date(Date.now())}
              description="lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae."
              finishedDate={new Date(Date.now())}
              status="FINISHED"
              treatementName="Couronne"
            />

            <TreatementItem
              createdAt={new Date(Date.now())}
              description="Description du Traitement 2"
              finishedDate={new Date(Date.now())}
              status="PENDING"
              treatementName="Couronne"
            />
            <TreatementItem
              createdAt={new Date(Date.now())}
              description="Description du Traitement 2"
              finishedDate={new Date(Date.now())}
              status="PENDING"
              treatementName="Couronne"
            />
            <TreatementItem
              createdAt={new Date(Date.now())}
              description="Description du Traitement 2"
              finishedDate={new Date(Date.now())}
              status="PENDING"
              treatementName="Couronne"
            />
            <TreatementItem
              createdAt={new Date(Date.now())}
              description="Description du Traitement 2"
              finishedDate={new Date(Date.now())}
              status="PENDING"
              treatementName="Couronne"
            />
            <TreatementItem
              createdAt={new Date(Date.now())}
              description="Description du Traitement 2"
              finishedDate={new Date(Date.now())}
              status="PENDING"
              treatementName="Couronne"
            />
          </div>
          <Link href={`${id}/add-treatement`} className="mt-2 inline-block">
            <AppButton>
              <Plus size="16px" />
              Ajouter un traitement
            </AppButton>
          </Link>
        </div>
      </div>
    </ContentContainer>
  );
}

export default Page;
