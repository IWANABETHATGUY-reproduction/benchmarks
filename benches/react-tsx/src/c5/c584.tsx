import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1753 } from '../c17/c1753';
import { Component1754 } from '../c17/c1754';
import { Component1755 } from '../c17/c1755';

interface Item584<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode584 { Compact, Expanded, Hidden }

export interface Component584Props extends BaseProps {
  label?: string;
  initialMode?: Mode584;
  children?: ReactNode;
}

function computeItems584(seed: number, size: number): Item584[] {
  const items: Item584[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 696) % 997 });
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

export function Component584({ id, depth, className, onSelect, label = 'Component 584', initialMode = Mode584.Compact }: Component584Props) {
  const [mode, setMode] = useState<Mode584>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems584(696, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode584.Compact ? Mode584.Expanded : Mode584.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode584.Hidden) return null;

  return (
    <section className={classNames('component-584', className, mode === Mode584.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode584.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1753 id={id + '-1753'} depth={depth + 1} onSelect={onSelect} />
        <Component1754 id={id + '-1754'} depth={depth + 1} onSelect={onSelect} />
        <Component1755 id={id + '-1755'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
