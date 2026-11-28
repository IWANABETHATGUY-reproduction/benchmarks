import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4123 } from '../c41/c4123';
import { Component4124 } from '../c41/c4124';
import { Component4125 } from '../c41/c4125';

interface Item1374<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1374 { Compact, Expanded, Hidden }

export interface Component1374Props extends BaseProps {
  label?: string;
  initialMode?: Mode1374;
  children?: ReactNode;
}

function computeItems1374(seed: number, size: number): Item1374[] {
  const items: Item1374[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 418) % 997 });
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

export function Component1374({ id, depth, className, onSelect, label = 'Component 1374', initialMode = Mode1374.Compact }: Component1374Props) {
  const [mode, setMode] = useState<Mode1374>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1374(418, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1374.Compact ? Mode1374.Expanded : Mode1374.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1374.Hidden) return null;

  return (
    <section className={classNames('component-1374', className, mode === Mode1374.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1374.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4123 id={id + '-4123'} depth={depth + 1} onSelect={onSelect} />
        <Component4124 id={id + '-4124'} depth={depth + 1} onSelect={onSelect} />
        <Component4125 id={id + '-4125'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
