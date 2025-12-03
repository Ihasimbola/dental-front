import React from "react";
import T11 from "./T11";
import T12 from "./T12";
import T13 from "./T13";
import T14 from "./T14";
import T15 from "./T15";
import T16 from "./T16";
import T17 from "./T17";
import T18 from "./T18";
import T21 from "./T21";
import T22 from "./T22";
import T23 from "./T23";
import T24 from "./T24";
import T25 from "./T25";
import T26 from "./T26";
import T27 from "./T27";
import T28 from "./T28";
import T31 from "./T31";
import T32 from "./T32";
import T33 from "./T33";
import T34 from "./T34";
import T35 from "./T35";
import T36 from "./T36";
import T37 from "./T37";
import T38 from "./T38";
import T41 from "./T41";
import T42 from "./T42";
import T43 from "./T43";
import T44 from "./T44";
import T45 from "./T45";
import T46 from "./T46";
import T47 from "./T47";
import T48 from "./T48";
import { cn } from "@/lib/utils";
import styles from "./style.module.css";
import { dbDiag } from "@/app/app/patients/consultation/[id]/data";

export const teeth = {
  T11,
  T12,
  T13,
  T14,
  T15,
  T16,
  T17,
  T18,
  T21,
  T22,
  T23,
  T24,
  T25,
  T26,
  T27,
  T28,
  T31,
  T32,
  T33,
  T34,
  T35,
  T36,
  T37,
  T38,
  T41,
  T42,
  T43,
  T44,
  T45,
  T46,
  T47,
  T48,
};

const teethKeys = Object.keys(teeth);
const teethPerQuadrant = [] as string[][]; // array of four quadrants
let quadrant = [];

// slice teeth into four quadrants
// each quadrant has an array of 8 teeth
for (let i = 1; i < teethKeys.length + 1; ++i) {
  quadrant.push(teethKeys[i - 1]);
  if (!(i % 8) && i !== 0) {
    teethPerQuadrant.push(quadrant);
    quadrant = [];
  }
}

interface Props {
  name: keyof typeof teeth;
  width?: string;
  height?: string;
  teethDiagnostic: (typeof dbDiag)[0];
  teethName: string;
}

function Teeth({ name, width, height, teethDiagnostic, teethName }: Props) {
  const TeethSvg = teeth[name];

  const teethMarker = teethDiagnostic.diagnostics.map((diagnostic, idx) => {
    // chech diagnostic made for each teeth.
    // if teeth has diagnostic then identify which teeth and display a marker to with it.
    if (teethDiagnostic.isDiagnosticated) {
      if (teethName.includes(diagnostic.teeth.toString())) {
        return (
          <div
            key={diagnostic.teeth + idx}
            className={cn(
              "rounded-full w-4 h-4  justify-self-center",
              diagnostic.treatement.status === "Finished"
                ? "bg-green"
                : "bg-yellow"
            )}
          ></div>
        );
      }
    }
  });

  let isTeethAbsent = false;

  teethDiagnostic.diagnostics.forEach((diagnostic) => {
    if (
      teethName.includes(diagnostic.teeth.toString()) &&
      diagnostic.isAbsent
    ) {
      isTeethAbsent = true;
    }
  });

  return (
    <button
      type="button"
      key={name}
      className={cn(
        styles.teethContainer,
        isTeethAbsent ? "bg-black" : "bg-light",
        "rounded-lg mx-1 transition-outline duration-150 ease-in"
      )}
    >
      <TeethSvg width={width} height={height} />
      {teethMarker}
    </button>
  );
}

export default Teeth;
export { teethPerQuadrant };
