import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1444 } from '../c14/c1444';
import { Component1445 } from '../c14/c1445';
import { Component1446 } from '../c14/c1446';

interface Item481<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode481 { Compact, Expanded, Hidden }

export interface Component481Props extends BaseProps {
  label?: string;
  initialMode?: Mode481;
  children?: ReactNode;
}

function computeItems481(seed: number, size: number): Item481[] {
  const items: Item481[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 281) % 997 });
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

export function Component481({ id, depth, className, onSelect, label = 'Component 481', initialMode = Mode481.Compact }: Component481Props) {
  const [mode, setMode] = useState<Mode481>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems481(281, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode481.Compact ? Mode481.Expanded : Mode481.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode481.Hidden) return null;

  return (
    <section className={classNames('component-481', className, mode === Mode481.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode481.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1444 id={id + '-1444'} depth={depth + 1} onSelect={onSelect} />
        <Component1445 id={id + '-1445'} depth={depth + 1} onSelect={onSelect} />
        <Component1446 id={id + '-1446'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
