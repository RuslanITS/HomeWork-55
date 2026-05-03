import { useState } from 'react';
import Grid from './components/Grid/Grid.tsx';
import ResetButton from './components/ResetButton/ResetButton.tsx'
import Tries from './components/Tries/Tries.tsx';
import type { Item } from "./types";

const App = () => {

  const createItems = () => {
    const randomIndex = Math.floor(Math.random() * 36);

    const arr: Item[] = [];

    for (let i = 0; i < 36; i++) {
      arr.push({
        id: i,
        hasItem: i === randomIndex,
        clicked: false,
      });
    }

    return arr;
  };

  const [items, setItems] = useState(() => createItems());
  const [tries, setTries] = useState(0);
  const [found, setFound] = useState(false);

  const handleClick = (id: number) => {
    if (found) return;

    const newItems = [...items];
    const index = newItems.findIndex(item => item.id === id);

    if (index === -1) return;
    if (newItems[index].clicked) return;

    newItems[index] = {
      ...newItems[index],
      clicked: true,
    };

    setItems(newItems);
    setTries(prev => prev + 1);

    if (newItems[index].hasItem) {
      setFound(true);
    }
  };

  const handleReset = () => {
    setItems(createItems());
    setTries(0);
    setFound(false);
  };

  return (
    <div className="container">
      <Grid items={items} onCellClick={handleClick} />

      <Tries tries={tries} />

      {found && <p className={'found-P'}>Мина найдена!</p>}

      <ResetButton onReset={handleReset} />
    </div>
  );
};

export default App;