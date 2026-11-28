import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2965 } from '../c29/c2965';
import { Component2966 } from '../c29/c2966';
import { Component2967 } from '../c29/c2967';

interface Item988<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode988 { Compact, Expanded, Hidden }

export interface Component988Props extends BaseProps {
  label?: string;
  initialMode?: Mode988;
  children?: ReactNode;
}

function computeItems988(seed: number, size: number): Item988[] {
  const items: Item988[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 244) % 997 });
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

export function Component988({ id, depth, className, onSelect, label = 'Component 988', initialMode = Mode988.Compact }: Component988Props) {
  const [mode, setMode] = useState<Mode988>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems988(244, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode988.Compact ? Mode988.Expanded : Mode988.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode988.Hidden) return null;

  return (
    <section className={classNames('component-988', className, mode === Mode988.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode988.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2965 id={id + '-2965'} depth={depth + 1} onSelect={onSelect} />
        <Component2966 id={id + '-2966'} depth={depth + 1} onSelect={onSelect} />
        <Component2967 id={id + '-2967'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
