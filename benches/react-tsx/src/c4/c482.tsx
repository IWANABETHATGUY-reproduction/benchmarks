import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1447 } from '../c14/c1447';
import { Component1448 } from '../c14/c1448';
import { Component1449 } from '../c14/c1449';

interface Item482<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode482 { Compact, Expanded, Hidden }

export interface Component482Props extends BaseProps {
  label?: string;
  initialMode?: Mode482;
  children?: ReactNode;
}

function computeItems482(seed: number, size: number): Item482[] {
  const items: Item482[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 668) % 997 });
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

export function Component482({ id, depth, className, onSelect, label = 'Component 482', initialMode = Mode482.Compact }: Component482Props) {
  const [mode, setMode] = useState<Mode482>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems482(668, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode482.Compact ? Mode482.Expanded : Mode482.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode482.Hidden) return null;

  return (
    <section className={classNames('component-482', className, mode === Mode482.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode482.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1447 id={id + '-1447'} depth={depth + 1} onSelect={onSelect} />
        <Component1448 id={id + '-1448'} depth={depth + 1} onSelect={onSelect} />
        <Component1449 id={id + '-1449'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
