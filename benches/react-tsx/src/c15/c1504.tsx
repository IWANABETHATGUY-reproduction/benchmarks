import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4513 } from '../c45/c4513';
import { Component4514 } from '../c45/c4514';
import { Component4515 } from '../c45/c4515';

interface Item1504<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1504 { Compact, Expanded, Hidden }

export interface Component1504Props extends BaseProps {
  label?: string;
  initialMode?: Mode1504;
  children?: ReactNode;
}

function computeItems1504(seed: number, size: number): Item1504[] {
  const items: Item1504[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 94) % 997 });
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

export function Component1504({ id, depth, className, onSelect, label = 'Component 1504', initialMode = Mode1504.Compact }: Component1504Props) {
  const [mode, setMode] = useState<Mode1504>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1504(94, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1504.Compact ? Mode1504.Expanded : Mode1504.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1504.Hidden) return null;

  return (
    <section className={classNames('component-1504', className, mode === Mode1504.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1504.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4513 id={id + '-4513'} depth={depth + 1} onSelect={onSelect} />
        <Component4514 id={id + '-4514'} depth={depth + 1} onSelect={onSelect} />
        <Component4515 id={id + '-4515'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
