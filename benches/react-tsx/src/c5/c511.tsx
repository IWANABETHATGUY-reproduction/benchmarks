import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1534 } from '../c15/c1534';
import { Component1535 } from '../c15/c1535';
import { Component1536 } from '../c15/c1536';

interface Item511<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode511 { Compact, Expanded, Hidden }

export interface Component511Props extends BaseProps {
  label?: string;
  initialMode?: Mode511;
  children?: ReactNode;
}

function computeItems511(seed: number, size: number): Item511[] {
  const items: Item511[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 249) % 997 });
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

export function Component511({ id, depth, className, onSelect, label = 'Component 511', initialMode = Mode511.Compact }: Component511Props) {
  const [mode, setMode] = useState<Mode511>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems511(249, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode511.Compact ? Mode511.Expanded : Mode511.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode511.Hidden) return null;

  return (
    <section className={classNames('component-511', className, mode === Mode511.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode511.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1534 id={id + '-1534'} depth={depth + 1} onSelect={onSelect} />
        <Component1535 id={id + '-1535'} depth={depth + 1} onSelect={onSelect} />
        <Component1536 id={id + '-1536'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
