import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1294 } from '../c12/c1294';
import { Component1295 } from '../c12/c1295';
import { Component1296 } from '../c12/c1296';

interface Item431<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode431 { Compact, Expanded, Hidden }

export interface Component431Props extends BaseProps {
  label?: string;
  initialMode?: Mode431;
  children?: ReactNode;
}

function computeItems431(seed: number, size: number): Item431[] {
  const items: Item431[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 628) % 997 });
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

export function Component431({ id, depth, className, onSelect, label = 'Component 431', initialMode = Mode431.Compact }: Component431Props) {
  const [mode, setMode] = useState<Mode431>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems431(628, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode431.Compact ? Mode431.Expanded : Mode431.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode431.Hidden) return null;

  return (
    <section className={classNames('component-431', className, mode === Mode431.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode431.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1294 id={id + '-1294'} depth={depth + 1} onSelect={onSelect} />
        <Component1295 id={id + '-1295'} depth={depth + 1} onSelect={onSelect} />
        <Component1296 id={id + '-1296'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
