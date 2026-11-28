import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1417 } from '../c14/c1417';
import { Component1418 } from '../c14/c1418';
import { Component1419 } from '../c14/c1419';

interface Item472<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode472 { Compact, Expanded, Hidden }

export interface Component472Props extends BaseProps {
  label?: string;
  initialMode?: Mode472;
  children?: ReactNode;
}

function computeItems472(seed: number, size: number): Item472[] {
  const items: Item472[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 97) % 997 });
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

export function Component472({ id, depth, className, onSelect, label = 'Component 472', initialMode = Mode472.Compact }: Component472Props) {
  const [mode, setMode] = useState<Mode472>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems472(97, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode472.Compact ? Mode472.Expanded : Mode472.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode472.Hidden) return null;

  return (
    <section className={classNames('component-472', className, mode === Mode472.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode472.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1417 id={id + '-1417'} depth={depth + 1} onSelect={onSelect} />
        <Component1418 id={id + '-1418'} depth={depth + 1} onSelect={onSelect} />
        <Component1419 id={id + '-1419'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
