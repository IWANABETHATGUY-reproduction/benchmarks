import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1390 } from '../c13/c1390';
import { Component1391 } from '../c13/c1391';
import { Component1392 } from '../c13/c1392';

interface Item463<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode463 { Compact, Expanded, Hidden }

export interface Component463Props extends BaseProps {
  label?: string;
  initialMode?: Mode463;
  children?: ReactNode;
}

function computeItems463(seed: number, size: number): Item463[] {
  const items: Item463[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 98) % 997 });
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

export function Component463({ id, depth, className, onSelect, label = 'Component 463', initialMode = Mode463.Compact }: Component463Props) {
  const [mode, setMode] = useState<Mode463>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems463(98, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode463.Compact ? Mode463.Expanded : Mode463.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode463.Hidden) return null;

  return (
    <section className={classNames('component-463', className, mode === Mode463.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode463.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1390 id={id + '-1390'} depth={depth + 1} onSelect={onSelect} />
        <Component1391 id={id + '-1391'} depth={depth + 1} onSelect={onSelect} />
        <Component1392 id={id + '-1392'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
