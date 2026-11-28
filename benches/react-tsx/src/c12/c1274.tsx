import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3823 } from '../c38/c3823';
import { Component3824 } from '../c38/c3824';
import { Component3825 } from '../c38/c3825';

interface Item1274<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1274 { Compact, Expanded, Hidden }

export interface Component1274Props extends BaseProps {
  label?: string;
  initialMode?: Mode1274;
  children?: ReactNode;
}

function computeItems1274(seed: number, size: number): Item1274[] {
  const items: Item1274[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 919) % 997 });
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

export function Component1274({ id, depth, className, onSelect, label = 'Component 1274', initialMode = Mode1274.Compact }: Component1274Props) {
  const [mode, setMode] = useState<Mode1274>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1274(919, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1274.Compact ? Mode1274.Expanded : Mode1274.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1274.Hidden) return null;

  return (
    <section className={classNames('component-1274', className, mode === Mode1274.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1274.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3823 id={id + '-3823'} depth={depth + 1} onSelect={onSelect} />
        <Component3824 id={id + '-3824'} depth={depth + 1} onSelect={onSelect} />
        <Component3825 id={id + '-3825'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
