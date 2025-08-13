import * as React from "react";
import { XrmUtility } from ".";
import {
  FluentProvider,
  Switch,
  webLightTheme,
  SwitchProps,
} from "@fluentui/react-components";

export type UtilityToggleProps = {
  label: string;
  toggleValue: boolean;

  onChange: (clickValue: boolean) => void;
} & SwitchProps;

const UtilityToggle: React.FC<UtilityToggleProps> = ({
  label,
  toggleValue,
  onChange,
  ...ToggleButtonProps
}) => {
  const [checked, setChecked] = React.useState(toggleValue);
  console.log("initial: " + checked);

  // Function to handle toggle changes (can be used anywhere)
  const handleToggleChange = (newChecked: boolean) => {
    if (newChecked !== checked) {
      setChecked(newChecked);
      onChange(newChecked);
    }
  };

  // Sync with parent state when `toggleValue` changes
  React.useEffect(() => {
    handleToggleChange(toggleValue);
  }, [toggleValue]);

  return (
    <>
      <FluentProvider theme={webLightTheme}>
        <Switch
          checked={checked}
          label={label ? label : checked ? "Checked" : "Unchecked"}
          onChange={(ev) => handleToggleChange(ev.currentTarget.checked)}
          {...ToggleButtonProps}
        />
      </FluentProvider>
    </>
  );
};

export default UtilityToggle;
