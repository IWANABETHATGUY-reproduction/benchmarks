import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4573 } from '../c45/c4573';
import { Component4574 } from '../c45/c4574';
import { Component4575 } from '../c45/c4575';

interface Item1524<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1524 { Compact, Expanded, Hidden }

export interface Component1524Props extends BaseProps {
  label?: string;
  initialMode?: Mode1524;
  children?: ReactNode;
}

function computeItems1524(seed: number, size: number): Item1524[] {
  const items: Item1524[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 70) % 997 });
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

export function Component1524({ id, depth, className, onSelect, label = 'Component 1524', initialMode = Mode1524.Compact }: Component1524Props) {
  const [mode, setMode] = useState<Mode1524>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1524(70, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1524.Compact ? Mode1524.Expanded : Mode1524.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1524.Hidden) return null;

  return (
    <section className={classNames('component-1524', className, mode === Mode1524.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1524.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4573 id={id + '-4573'} depth={depth + 1} onSelect={onSelect} />
        <Component4574 id={id + '-4574'} depth={depth + 1} onSelect={onSelect} />
        <Component4575 id={id + '-4575'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
