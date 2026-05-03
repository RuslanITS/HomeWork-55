import type { CellProps } from "../../types";
import './Cell.css'

const Cell = ({item, onClick}: CellProps) => {
  return (
    <div
      onClick={() => onClick(item.id)}
      className={item.clicked ? 'cell active' : 'cell'}
    >
      {item.clicked && item.hasItem && 'X'}
      {item.clicked && !item.hasItem && ''}
    </div>
  );
};

export default Cell;