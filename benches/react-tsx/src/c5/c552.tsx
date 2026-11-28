import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1657 } from '../c16/c1657';
import { Component1658 } from '../c16/c1658';
import { Component1659 } from '../c16/c1659';

interface Item552<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode552 { Compact, Expanded, Hidden }

export interface Component552Props extends BaseProps {
  label?: string;
  initialMode?: Mode552;
  children?: ReactNode;
}

function computeItems552(seed: number, size: number): Item552[] {
  const items: Item552[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 191) % 997 });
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

export function Component552({ id, depth, className, onSelect, label = 'Component 552', initialMode = Mode552.Compact }: Component552Props) {
  const [mode, setMode] = useState<Mode552>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems552(191, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode552.Compact ? Mode552.Expanded : Mode552.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode552.Hidden) return null;

  return (
    <section className={classNames('component-552', className, mode === Mode552.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode552.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1657 id={id + '-1657'} depth={depth + 1} onSelect={onSelect} />
        <Component1658 id={id + '-1658'} depth={depth + 1} onSelect={onSelect} />
        <Component1659 id={id + '-1659'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
