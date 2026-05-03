import type { ResetProps } from "../../types";
import './ResetButton.css'

const ResetButton = ({onReset}: ResetProps) => {
  return (
    <button className="reset-button" onClick={onReset}>
      Reset
    </button>
  );
};

export default ResetButton;