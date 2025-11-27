import React from "react";
import AppText from "../display/AppText";

interface Props {
  title: string;
  description?: string;
}

function ContentTitle(props: Props) {
  const { title, description } = props;

  return (
    <div className="mb-0.5">
      <AppText weight="semibold" size="lg">
        {title}
      </AppText>
      {description && (
        <AppText size="sm" weight="light" color="gray1">
          {description}
        </AppText>
      )}
    </div>
  );
}

export default ContentTitle;
