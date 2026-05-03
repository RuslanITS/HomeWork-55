import type { TriesProps } from "../../types";
import './Tries.css'

const Tries = ({tries}: TriesProps) => {
  return <p className={'tries'}>Tries: {tries}</p>;
};

export default Tries;