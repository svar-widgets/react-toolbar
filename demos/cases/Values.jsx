import { useState, useCallback } from 'react';
import { Toolbar } from '../../src/index';
import { Slider, Button } from '@svar-ui/react-core';

const items = [
  { comp: Slider, min: 0, max: 100, key: 'x1' },
  { comp: 'spacer' },
  { comp: Slider, min: 0, max: 100, key: 'x2' },
];

const sameItems = [
  { comp: Slider, min: 0, max: 100, key: 'x1' },
  { comp: 'spacer' },
  { comp: Slider, min: 0, max: 100, key: 'x1' },
];

export default function Values() {
  const [message, setMessage] = useState('');
  const handler = useCallback((ev) => {
    const { value, item } = ev;
    setMessage(`${item.key} changed: ${value}`);
  }, []);

  const [values, setValues] = useState({ x1: 15, x2: 15 });
  const handleChangeValues = useCallback(
    (ev) => {
      const { value, item } = ev;
      setValues((prev) => ({ ...prev, [item.key]: value }));
      handler(ev);
    },
    [handler],
  );

  const [values2, setValues2] = useState({ x1: 15 });
  const handleChangeValues2 = useCallback(
    (ev) => {
      const { value, item } = ev;
      setValues2((prev) => ({ ...prev, [item.key]: value }));
      handler(ev);
    },
    [handler],
  );

  return (
    <>
      <div className="demo-status">{message}</div>

      <div className="demo-box">
        <h3>Binding different values</h3>
        <Toolbar
          items={items}
          css="demo-toolbar"
          values={values}
          onChange={handleChangeValues}
        />
        <span className="demo-code">{JSON.stringify(values)}</span>
        <br />
        <Button
          text="Reset x1"
          onClick={() => setValues((v) => ({ ...v, x1: 1 }))}
        />{' '}
        <Button
          text="Reset x2"
          onClick={() => setValues((v) => ({ ...v, x2: 1 }))}
        />
      </div>

      <div className="demo-box">
        <h3>Binding the same value</h3>
        <Toolbar
          items={sameItems}
          css="demo-toolbar"
          values={values2}
          onChange={handleChangeValues2}
        />
      </div>
    </>
  );
}
