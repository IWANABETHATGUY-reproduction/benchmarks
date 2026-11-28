import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3946 } from '../c39/c3946';
import { Component3947 } from '../c39/c3947';
import { Component3948 } from '../c39/c3948';

interface Item1315<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1315 { Compact, Expanded, Hidden }

export interface Component1315Props extends BaseProps {
  label?: string;
  initialMode?: Mode1315;
  children?: ReactNode;
}

function computeItems1315(seed: number, size: number): Item1315[] {
  const items: Item1315[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 447) % 997 });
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

export function Component1315({ id, depth, className, onSelect, label = 'Component 1315', initialMode = Mode1315.Compact }: Component1315Props) {
  const [mode, setMode] = useState<Mode1315>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1315(447, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1315.Compact ? Mode1315.Expanded : Mode1315.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1315.Hidden) return null;

  return (
    <section className={classNames('component-1315', className, mode === Mode1315.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1315.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3946 id={id + '-3946'} depth={depth + 1} onSelect={onSelect} />
        <Component3947 id={id + '-3947'} depth={depth + 1} onSelect={onSelect} />
        <Component3948 id={id + '-3948'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
