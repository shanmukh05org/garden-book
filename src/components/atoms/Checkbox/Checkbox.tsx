import { FC } from "react";
import { Checked, Unchecked } from "../Icons";

type CheckBoxProps = React.HTMLAttributes<HTMLDivElement> & {
  checked: boolean;
};

export const CheckBox: FC<CheckBoxProps> = ({ checked, ...props }) => {
  return (
    <div {...props}>
      {checked ? (
        <Checked className="gf-cursor-pointer" />
      ) : (
        <Unchecked className="gf-cursor-pointer" />
      )}
    </div>
  );
};
