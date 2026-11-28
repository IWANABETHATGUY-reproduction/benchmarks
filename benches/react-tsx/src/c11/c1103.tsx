import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3310 } from '../c33/c3310';
import { Component3311 } from '../c33/c3311';
import { Component3312 } from '../c33/c3312';

interface Item1103<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1103 { Compact, Expanded, Hidden }

export interface Component1103Props extends BaseProps {
  label?: string;
  initialMode?: Mode1103;
  children?: ReactNode;
}

function computeItems1103(seed: number, size: number): Item1103[] {
  const items: Item1103[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 980) % 997 });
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

export function Component1103({ id, depth, className, onSelect, label = 'Component 1103', initialMode = Mode1103.Compact }: Component1103Props) {
  const [mode, setMode] = useState<Mode1103>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1103(980, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1103.Compact ? Mode1103.Expanded : Mode1103.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1103.Hidden) return null;

  return (
    <section className={classNames('component-1103', className, mode === Mode1103.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1103.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3310 id={id + '-3310'} depth={depth + 1} onSelect={onSelect} />
        <Component3311 id={id + '-3311'} depth={depth + 1} onSelect={onSelect} />
        <Component3312 id={id + '-3312'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
