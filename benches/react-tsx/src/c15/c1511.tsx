import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4534 } from '../c45/c4534';
import { Component4535 } from '../c45/c4535';
import { Component4536 } from '../c45/c4536';

interface Item1511<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1511 { Compact, Expanded, Hidden }

export interface Component1511Props extends BaseProps {
  label?: string;
  initialMode?: Mode1511;
  children?: ReactNode;
}

function computeItems1511(seed: number, size: number): Item1511[] {
  const items: Item1511[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 542) % 997 });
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

export function Component1511({ id, depth, className, onSelect, label = 'Component 1511', initialMode = Mode1511.Compact }: Component1511Props) {
  const [mode, setMode] = useState<Mode1511>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1511(542, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1511.Compact ? Mode1511.Expanded : Mode1511.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1511.Hidden) return null;

  return (
    <section className={classNames('component-1511', className, mode === Mode1511.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1511.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4534 id={id + '-4534'} depth={depth + 1} onSelect={onSelect} />
        <Component4535 id={id + '-4535'} depth={depth + 1} onSelect={onSelect} />
        <Component4536 id={id + '-4536'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
