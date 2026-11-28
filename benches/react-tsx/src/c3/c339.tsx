import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1018 } from '../c10/c1018';
import { Component1019 } from '../c10/c1019';
import { Component1020 } from '../c10/c1020';

interface Item339<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode339 { Compact, Expanded, Hidden }

export interface Component339Props extends BaseProps {
  label?: string;
  initialMode?: Mode339;
  children?: ReactNode;
}

function computeItems339(seed: number, size: number): Item339[] {
  const items: Item339[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 996) % 997 });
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

export function Component339({ id, depth, className, onSelect, label = 'Component 339', initialMode = Mode339.Compact }: Component339Props) {
  const [mode, setMode] = useState<Mode339>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems339(996, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode339.Compact ? Mode339.Expanded : Mode339.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode339.Hidden) return null;

  return (
    <section className={classNames('component-339', className, mode === Mode339.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode339.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1018 id={id + '-1018'} depth={depth + 1} onSelect={onSelect} />
        <Component1019 id={id + '-1019'} depth={depth + 1} onSelect={onSelect} />
        <Component1020 id={id + '-1020'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
