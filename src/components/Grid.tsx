import Cell from './Cell';
import type { GridProps } from '../types';

const Grid = ({ items, onCellClick }: GridProps) => {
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