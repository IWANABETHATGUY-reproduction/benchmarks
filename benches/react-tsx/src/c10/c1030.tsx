import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3091 } from '../c30/c3091';
import { Component3092 } from '../c30/c3092';
import { Component3093 } from '../c30/c3093';

interface Item1030<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1030 { Compact, Expanded, Hidden }

export interface Component1030Props extends BaseProps {
  label?: string;
  initialMode?: Mode1030;
  children?: ReactNode;
}

function computeItems1030(seed: number, size: number): Item1030[] {
  const items: Item1030[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 42) % 997 });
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

export function Component1030({ id, depth, className, onSelect, label = 'Component 1030', initialMode = Mode1030.Compact }: Component1030Props) {
  const [mode, setMode] = useState<Mode1030>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1030(42, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1030.Compact ? Mode1030.Expanded : Mode1030.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1030.Hidden) return null;

  return (
    <section className={classNames('component-1030', className, mode === Mode1030.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1030.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3091 id={id + '-3091'} depth={depth + 1} onSelect={onSelect} />
        <Component3092 id={id + '-3092'} depth={depth + 1} onSelect={onSelect} />
        <Component3093 id={id + '-3093'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
