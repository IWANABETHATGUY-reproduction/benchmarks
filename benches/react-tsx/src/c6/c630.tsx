import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1891 } from '../c18/c1891';
import { Component1892 } from '../c18/c1892';
import { Component1893 } from '../c18/c1893';

interface Item630<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode630 { Compact, Expanded, Hidden }

export interface Component630Props extends BaseProps {
  label?: string;
  initialMode?: Mode630;
  children?: ReactNode;
}

function computeItems630(seed: number, size: number): Item630[] {
  const items: Item630[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 344) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component630({ id, depth, className, onSelect, label = 'Component 630', initialMode = Mode630.Compact }: Component630Props) {
  const [mode, setMode] = useState<Mode630>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems630(344, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode630.Compact ? Mode630.Expanded : Mode630.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode630.Hidden) return null;

  return (
    <section className={classNames('component-630', className, mode === Mode630.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode630.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1891 id={id + '-1891'} depth={depth + 1} onSelect={onSelect} />
        <Component1892 id={id + '-1892'} depth={depth + 1} onSelect={onSelect} />
        <Component1893 id={id + '-1893'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
