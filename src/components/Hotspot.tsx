import { forwardRef } from "react";
import Icon from "./Icon";

type Props = {
  label: string;
  active: boolean;
  onSelect: () => void;
};

export default forwardRef<HTMLButtonElement, Props>(function Hotspot({ label, active, onSelect }, ref) {
  return (
    <button className="hotspot" ref={ref} aria-pressed={active} aria-label={`Inspect ${label}`}
      title={label} onClick={onSelect}>
      <Icon name="plus" size={17} />
    </button>
  );
});
