import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4933 } from '../c49/c4933';
import { Component4934 } from '../c49/c4934';
import { Component4935 } from '../c49/c4935';

interface Item1644<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1644 { Compact, Expanded, Hidden }

export interface Component1644Props extends BaseProps {
  label?: string;
  initialMode?: Mode1644;
  children?: ReactNode;
}

function computeItems1644(seed: number, size: number): Item1644[] {
  const items: Item1644[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 477) % 997 });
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

export function Component1644({ id, depth, className, onSelect, label = 'Component 1644', initialMode = Mode1644.Compact }: Component1644Props) {
  const [mode, setMode] = useState<Mode1644>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1644(477, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1644.Compact ? Mode1644.Expanded : Mode1644.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1644.Hidden) return null;

  return (
    <section className={classNames('component-1644', className, mode === Mode1644.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1644.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4933 id={id + '-4933'} depth={depth + 1} onSelect={onSelect} />
        <Component4934 id={id + '-4934'} depth={depth + 1} onSelect={onSelect} />
        <Component4935 id={id + '-4935'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
