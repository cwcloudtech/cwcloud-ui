import React, { useContext } from "react";
import Translate from "./Translate/Translate";
import colors from "../Context/Colors";
import GlobalContext from "../Context/GlobalContext";

interface FilterSwitchProps {
  filters: { value: string; translationPath: string; }[];
  selectedValue: string;
  setSelectedValue: (...args: any[]) => any;
}

export default function FilterSwitch({
  filters,
  selectedValue,
  setSelectedValue,
}: FilterSwitchProps) {
  const context = useContext(GlobalContext);
  const _mode = context.mode;

  return (
    <div style={{ width: "fit-content" }}>
      <div
        className="toggleContainer"
        style={{
          backgroundColor: colors.secondBackground[_mode],
          border: "1px solid " + colors.border[_mode],
          color: colors.mainText[_mode],
        }}
      >
        {filters.map((filter, index) => {
          return (
            <div
              key={index}
              className={
                selectedValue === filter.value
                  ? "activeToggleItemContainer"
                  : "toggleItemContainer"
              }
              onClick={() => setSelectedValue(filter.value)}
            >
              <h5 className="toggleItemText">
                <Translate content={filter.translationPath} />
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
}
