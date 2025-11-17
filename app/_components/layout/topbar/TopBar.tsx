import React from "react";
import AppText from "../../display/AppText";

type Props = {};

function TopBar({}: Props) {
  return (
    <div className="px-4 py-4 flex items-center justify-between bg-white rounded-xl shadow-md">
      <AppText size="xl" weight="semibold">
        Rendez-Vous
      </AppText>
      <div>
        <AppText>Profile Utlisateur</AppText>
        <AppText size="xs" color="gray2" weight="thin">
          Admin
        </AppText>
      </div>
    </div>
  );
}

export default TopBar;
