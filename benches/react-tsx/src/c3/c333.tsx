import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1000 } from '../c10/c1000';
import { Component1001 } from '../c10/c1001';
import { Component1002 } from '../c10/c1002';

interface Item333<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode333 { Compact, Expanded, Hidden }

export interface Component333Props extends BaseProps {
  label?: string;
  initialMode?: Mode333;
  children?: ReactNode;
}

function computeItems333(seed: number, size: number): Item333[] {
  const items: Item333[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 470) % 997 });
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

export function Component333({ id, depth, className, onSelect, label = 'Component 333', initialMode = Mode333.Compact }: Component333Props) {
  const [mode, setMode] = useState<Mode333>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems333(470, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode333.Compact ? Mode333.Expanded : Mode333.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode333.Hidden) return null;

  return (
    <section className={classNames('component-333', className, mode === Mode333.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode333.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1000 id={id + '-1000'} depth={depth + 1} onSelect={onSelect} />
        <Component1001 id={id + '-1001'} depth={depth + 1} onSelect={onSelect} />
        <Component1002 id={id + '-1002'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
