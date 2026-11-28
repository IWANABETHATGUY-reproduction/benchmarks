import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3679 } from '../c36/c3679';
import { Component3680 } from '../c36/c3680';
import { Component3681 } from '../c36/c3681';

interface Item1226<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1226 { Compact, Expanded, Hidden }

export interface Component1226Props extends BaseProps {
  label?: string;
  initialMode?: Mode1226;
  children?: ReactNode;
}

function computeItems1226(seed: number, size: number): Item1226[] {
  const items: Item1226[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 744) % 997 });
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

export function Component1226({ id, depth, className, onSelect, label = 'Component 1226', initialMode = Mode1226.Compact }: Component1226Props) {
  const [mode, setMode] = useState<Mode1226>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1226(744, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1226.Compact ? Mode1226.Expanded : Mode1226.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1226.Hidden) return null;

  return (
    <section className={classNames('component-1226', className, mode === Mode1226.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1226.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3679 id={id + '-3679'} depth={depth + 1} onSelect={onSelect} />
        <Component3680 id={id + '-3680'} depth={depth + 1} onSelect={onSelect} />
        <Component3681 id={id + '-3681'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
