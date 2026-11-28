import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1933 } from '../c19/c1933';
import { Component1934 } from '../c19/c1934';
import { Component1935 } from '../c19/c1935';

interface Item644<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode644 { Compact, Expanded, Hidden }

export interface Component644Props extends BaseProps {
  label?: string;
  initialMode?: Mode644;
  children?: ReactNode;
}

function computeItems644(seed: number, size: number): Item644[] {
  const items: Item644[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 938) % 997 });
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

export function Component644({ id, depth, className, onSelect, label = 'Component 644', initialMode = Mode644.Compact }: Component644Props) {
  const [mode, setMode] = useState<Mode644>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems644(938, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode644.Compact ? Mode644.Expanded : Mode644.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode644.Hidden) return null;

  return (
    <section className={classNames('component-644', className, mode === Mode644.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode644.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1933 id={id + '-1933'} depth={depth + 1} onSelect={onSelect} />
        <Component1934 id={id + '-1934'} depth={depth + 1} onSelect={onSelect} />
        <Component1935 id={id + '-1935'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
