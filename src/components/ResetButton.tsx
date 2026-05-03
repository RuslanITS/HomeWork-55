import type {ResetProps} from "../types";

const ResetButton = ({ onReset }: ResetProps) => {
  return (
    <button className="reset-button" onClick={onReset}>
      Reset
    </button>
  );
};

export default ResetButton;