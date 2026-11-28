import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3487 } from '../c34/c3487';
import { Component3488 } from '../c34/c3488';
import { Component3489 } from '../c34/c3489';

interface Item1162<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1162 { Compact, Expanded, Hidden }

export interface Component1162Props extends BaseProps {
  label?: string;
  initialMode?: Mode1162;
  children?: ReactNode;
}

function computeItems1162(seed: number, size: number): Item1162[] {
  const items: Item1162[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 496) % 997 });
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

export function Component1162({ id, depth, className, onSelect, label = 'Component 1162', initialMode = Mode1162.Compact }: Component1162Props) {
  const [mode, setMode] = useState<Mode1162>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1162(496, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1162.Compact ? Mode1162.Expanded : Mode1162.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1162.Hidden) return null;

  return (
    <section className={classNames('component-1162', className, mode === Mode1162.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1162.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3487 id={id + '-3487'} depth={depth + 1} onSelect={onSelect} />
        <Component3488 id={id + '-3488'} depth={depth + 1} onSelect={onSelect} />
        <Component3489 id={id + '-3489'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
