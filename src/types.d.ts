export type Item = {
  id: number;
  hasItem: boolean;
  clicked: boolean;
};

export type CellProps = {
  item: Item;
  onClick: (id: number) => void;
};

export type GridProps = {
  items: Item[];
  onCellClick: (id: number) => void;
};

export type TriesProps = {
  tries: number;
};

export type ResetProps = {
  onReset: () => void;
};
