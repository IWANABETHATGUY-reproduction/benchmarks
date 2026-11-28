import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component478 } from '../c4/c478';
import { Component479 } from '../c4/c479';
import { Component480 } from '../c4/c480';

interface Item159<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode159 { Compact, Expanded, Hidden }

export interface Component159Props extends BaseProps {
  label?: string;
  initialMode?: Mode159;
  children?: ReactNode;
}

function computeItems159(seed: number, size: number): Item159[] {
  const items: Item159[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 794) % 997 });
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

export function Component159({ id, depth, className, onSelect, label = 'Component 159', initialMode = Mode159.Compact }: Component159Props) {
  const [mode, setMode] = useState<Mode159>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems159(794, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode159.Compact ? Mode159.Expanded : Mode159.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode159.Hidden) return null;

  return (
    <section className={classNames('component-159', className, mode === Mode159.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode159.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component478 id={id + '-478'} depth={depth + 1} onSelect={onSelect} />
        <Component479 id={id + '-479'} depth={depth + 1} onSelect={onSelect} />
        <Component480 id={id + '-480'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
