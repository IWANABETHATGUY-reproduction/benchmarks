import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4927 } from '../c49/c4927';
import { Component4928 } from '../c49/c4928';
import { Component4929 } from '../c49/c4929';

interface Item1642<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1642 { Compact, Expanded, Hidden }

export interface Component1642Props extends BaseProps {
  label?: string;
  initialMode?: Mode1642;
  children?: ReactNode;
}

function computeItems1642(seed: number, size: number): Item1642[] {
  const items: Item1642[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 117) % 997 });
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

export function Component1642({ id, depth, className, onSelect, label = 'Component 1642', initialMode = Mode1642.Compact }: Component1642Props) {
  const [mode, setMode] = useState<Mode1642>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1642(117, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1642.Compact ? Mode1642.Expanded : Mode1642.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1642.Hidden) return null;

  return (
    <section className={classNames('component-1642', className, mode === Mode1642.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1642.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4927 id={id + '-4927'} depth={depth + 1} onSelect={onSelect} />
        <Component4928 id={id + '-4928'} depth={depth + 1} onSelect={onSelect} />
        <Component4929 id={id + '-4929'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
