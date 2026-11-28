import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2929 } from '../c29/c2929';
import { Component2930 } from '../c29/c2930';
import { Component2931 } from '../c29/c2931';

interface Item976<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode976 { Compact, Expanded, Hidden }

export interface Component976Props extends BaseProps {
  label?: string;
  initialMode?: Mode976;
  children?: ReactNode;
}

function computeItems976(seed: number, size: number): Item976[] {
  const items: Item976[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 321) % 997 });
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

export function Component976({ id, depth, className, onSelect, label = 'Component 976', initialMode = Mode976.Compact }: Component976Props) {
  const [mode, setMode] = useState<Mode976>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems976(321, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode976.Compact ? Mode976.Expanded : Mode976.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode976.Hidden) return null;

  return (
    <section className={classNames('component-976', className, mode === Mode976.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode976.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2929 id={id + '-2929'} depth={depth + 1} onSelect={onSelect} />
        <Component2930 id={id + '-2930'} depth={depth + 1} onSelect={onSelect} />
        <Component2931 id={id + '-2931'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
