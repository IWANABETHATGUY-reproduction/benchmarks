import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component40 } from './c40';
import { Component41 } from './c41';
import { Component42 } from './c42';

interface Item13<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode13 { Compact, Expanded, Hidden }

export interface Component13Props extends BaseProps {
  label?: string;
  initialMode?: Mode13;
  children?: ReactNode;
}

function computeItems13(seed: number, size: number): Item13[] {
  const items: Item13[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 403) % 997 });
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

export function Component13({ id, depth, className, onSelect, label = 'Component 13', initialMode = Mode13.Compact }: Component13Props) {
  const [mode, setMode] = useState<Mode13>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems13(403, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode13.Compact ? Mode13.Expanded : Mode13.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode13.Hidden) return null;

  return (
    <section className={classNames('component-13', className, mode === Mode13.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode13.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component40 id={id + '-40'} depth={depth + 1} onSelect={onSelect} />
        <Component41 id={id + '-41'} depth={depth + 1} onSelect={onSelect} />
        <Component42 id={id + '-42'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
