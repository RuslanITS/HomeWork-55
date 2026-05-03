import './App.css';
import { useState } from 'react';

type Item = {
  id: number;
  hasItem: boolean;
  clicked: boolean;
};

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
    <div className={'container'}>
      <div className="grid">
        {items.map(item => (
          <div
            key={item.id}
            onClick={() => handleClick(item.id)}
            className={item.clicked ? 'cell active' : 'cell'}
          >
            {item.clicked && item.hasItem && 'X'}
            {item.clicked && !item.hasItem && ' '}
          </div>
        ))}
      </div>

      <p>Tries: {tries}</p>

      {found && <p>Мина Найдена!</p>}

      <button
        className={'reset-button'}
        onClick={handleReset}>
        Reset</button>
    </div>
  );
};
export default App;