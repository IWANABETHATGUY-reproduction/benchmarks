import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4606 } from '../c46/c4606';
import { Component4607 } from '../c46/c4607';
import { Component4608 } from '../c46/c4608';

interface Item1535<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1535 { Compact, Expanded, Hidden }

export interface Component1535Props extends BaseProps {
  label?: string;
  initialMode?: Mode1535;
  children?: ReactNode;
}

function computeItems1535(seed: number, size: number): Item1535[] {
  const items: Item1535[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 626) % 997 });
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

export function Component1535({ id, depth, className, onSelect, label = 'Component 1535', initialMode = Mode1535.Compact }: Component1535Props) {
  const [mode, setMode] = useState<Mode1535>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1535(626, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1535.Compact ? Mode1535.Expanded : Mode1535.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1535.Hidden) return null;

  return (
    <section className={classNames('component-1535', className, mode === Mode1535.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1535.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4606 id={id + '-4606'} depth={depth + 1} onSelect={onSelect} />
        <Component4607 id={id + '-4607'} depth={depth + 1} onSelect={onSelect} />
        <Component4608 id={id + '-4608'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
