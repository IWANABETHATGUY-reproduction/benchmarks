import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1579 } from '../c15/c1579';
import { Component1580 } from '../c15/c1580';
import { Component1581 } from '../c15/c1581';

interface Item526<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode526 { Compact, Expanded, Hidden }

export interface Component526Props extends BaseProps {
  label?: string;
  initialMode?: Mode526;
  children?: ReactNode;
}

function computeItems526(seed: number, size: number): Item526[] {
  const items: Item526[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 43) % 997 });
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

export function Component526({ id, depth, className, onSelect, label = 'Component 526', initialMode = Mode526.Compact }: Component526Props) {
  const [mode, setMode] = useState<Mode526>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems526(43, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode526.Compact ? Mode526.Expanded : Mode526.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode526.Hidden) return null;

  return (
    <section className={classNames('component-526', className, mode === Mode526.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode526.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1579 id={id + '-1579'} depth={depth + 1} onSelect={onSelect} />
        <Component1580 id={id + '-1580'} depth={depth + 1} onSelect={onSelect} />
        <Component1581 id={id + '-1581'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
