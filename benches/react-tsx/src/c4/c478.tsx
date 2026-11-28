import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1435 } from '../c14/c1435';
import { Component1436 } from '../c14/c1436';
import { Component1437 } from '../c14/c1437';

interface Item478<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode478 { Compact, Expanded, Hidden }

export interface Component478Props extends BaseProps {
  label?: string;
  initialMode?: Mode478;
  children?: ReactNode;
}

function computeItems478(seed: number, size: number): Item478[] {
  const items: Item478[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 72) % 997 });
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

export function Component478({ id, depth, className, onSelect, label = 'Component 478', initialMode = Mode478.Compact }: Component478Props) {
  const [mode, setMode] = useState<Mode478>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems478(72, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode478.Compact ? Mode478.Expanded : Mode478.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode478.Hidden) return null;

  return (
    <section className={classNames('component-478', className, mode === Mode478.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode478.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1435 id={id + '-1435'} depth={depth + 1} onSelect={onSelect} />
        <Component1436 id={id + '-1436'} depth={depth + 1} onSelect={onSelect} />
        <Component1437 id={id + '-1437'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
