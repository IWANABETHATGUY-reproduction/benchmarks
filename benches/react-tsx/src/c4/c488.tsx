import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1465 } from '../c14/c1465';
import { Component1466 } from '../c14/c1466';
import { Component1467 } from '../c14/c1467';

interface Item488<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode488 { Compact, Expanded, Hidden }

export interface Component488Props extends BaseProps {
  label?: string;
  initialMode?: Mode488;
  children?: ReactNode;
}

function computeItems488(seed: number, size: number): Item488[] {
  const items: Item488[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 801) % 997 });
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

export function Component488({ id, depth, className, onSelect, label = 'Component 488', initialMode = Mode488.Compact }: Component488Props) {
  const [mode, setMode] = useState<Mode488>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems488(801, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode488.Compact ? Mode488.Expanded : Mode488.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode488.Hidden) return null;

  return (
    <section className={classNames('component-488', className, mode === Mode488.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode488.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1465 id={id + '-1465'} depth={depth + 1} onSelect={onSelect} />
        <Component1466 id={id + '-1466'} depth={depth + 1} onSelect={onSelect} />
        <Component1467 id={id + '-1467'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
