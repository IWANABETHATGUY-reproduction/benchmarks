import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1705 } from '../c17/c1705';
import { Component1706 } from '../c17/c1706';
import { Component1707 } from '../c17/c1707';

interface Item568<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode568 { Compact, Expanded, Hidden }

export interface Component568Props extends BaseProps {
  label?: string;
  initialMode?: Mode568;
  children?: ReactNode;
}

function computeItems568(seed: number, size: number): Item568[] {
  const items: Item568[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 554) % 997 });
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

export function Component568({ id, depth, className, onSelect, label = 'Component 568', initialMode = Mode568.Compact }: Component568Props) {
  const [mode, setMode] = useState<Mode568>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems568(554, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode568.Compact ? Mode568.Expanded : Mode568.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode568.Hidden) return null;

  return (
    <section className={classNames('component-568', className, mode === Mode568.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode568.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1705 id={id + '-1705'} depth={depth + 1} onSelect={onSelect} />
        <Component1706 id={id + '-1706'} depth={depth + 1} onSelect={onSelect} />
        <Component1707 id={id + '-1707'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
