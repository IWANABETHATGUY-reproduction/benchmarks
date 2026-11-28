import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1480 } from '../c14/c1480';
import { Component1481 } from '../c14/c1481';
import { Component1482 } from '../c14/c1482';

interface Item493<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode493 { Compact, Expanded, Hidden }

export interface Component493Props extends BaseProps {
  label?: string;
  initialMode?: Mode493;
  children?: ReactNode;
}

function computeItems493(seed: number, size: number): Item493[] {
  const items: Item493[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 71) % 997 });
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

export function Component493({ id, depth, className, onSelect, label = 'Component 493', initialMode = Mode493.Compact }: Component493Props) {
  const [mode, setMode] = useState<Mode493>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems493(71, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode493.Compact ? Mode493.Expanded : Mode493.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode493.Hidden) return null;

  return (
    <section className={classNames('component-493', className, mode === Mode493.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode493.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1480 id={id + '-1480'} depth={depth + 1} onSelect={onSelect} />
        <Component1481 id={id + '-1481'} depth={depth + 1} onSelect={onSelect} />
        <Component1482 id={id + '-1482'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
