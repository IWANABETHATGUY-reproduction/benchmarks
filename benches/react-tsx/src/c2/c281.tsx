import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component844 } from '../c8/c844';
import { Component845 } from '../c8/c845';
import { Component846 } from '../c8/c846';

interface Item281<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode281 { Compact, Expanded, Hidden }

export interface Component281Props extends BaseProps {
  label?: string;
  initialMode?: Mode281;
  children?: ReactNode;
}

function computeItems281(seed: number, size: number): Item281[] {
  const items: Item281[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 976) % 997 });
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

export function Component281({ id, depth, className, onSelect, label = 'Component 281', initialMode = Mode281.Compact }: Component281Props) {
  const [mode, setMode] = useState<Mode281>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems281(976, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode281.Compact ? Mode281.Expanded : Mode281.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode281.Hidden) return null;

  return (
    <section className={classNames('component-281', className, mode === Mode281.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode281.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component844 id={id + '-844'} depth={depth + 1} onSelect={onSelect} />
        <Component845 id={id + '-845'} depth={depth + 1} onSelect={onSelect} />
        <Component846 id={id + '-846'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
