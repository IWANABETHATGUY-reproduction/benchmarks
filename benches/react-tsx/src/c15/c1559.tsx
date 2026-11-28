import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4678 } from '../c46/c4678';
import { Component4679 } from '../c46/c4679';
import { Component4680 } from '../c46/c4680';

interface Item1559<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1559 { Compact, Expanded, Hidden }

export interface Component1559Props extends BaseProps {
  label?: string;
  initialMode?: Mode1559;
  children?: ReactNode;
}

function computeItems1559(seed: number, size: number): Item1559[] {
  const items: Item1559[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 608) % 997 });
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

export function Component1559({ id, depth, className, onSelect, label = 'Component 1559', initialMode = Mode1559.Compact }: Component1559Props) {
  const [mode, setMode] = useState<Mode1559>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1559(608, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1559.Compact ? Mode1559.Expanded : Mode1559.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1559.Hidden) return null;

  return (
    <section className={classNames('component-1559', className, mode === Mode1559.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1559.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4678 id={id + '-4678'} depth={depth + 1} onSelect={onSelect} />
        <Component4679 id={id + '-4679'} depth={depth + 1} onSelect={onSelect} />
        <Component4680 id={id + '-4680'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
