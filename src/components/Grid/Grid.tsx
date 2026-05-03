import type { GridProps } from '../../types';
import Cell from "../Cell/Cell.tsx";
import './Grid.css';

const Grid = ({items, onCellClick}: GridProps) => {
  return (
    <div className="grid">
      {items.map(item => (
        <Cell
          key={item.id}
          item={item}
          onClick={onCellClick}
        />
      ))}
    </div>
  );
};

export default Grid;