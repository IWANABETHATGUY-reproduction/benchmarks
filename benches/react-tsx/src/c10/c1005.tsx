import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3016 } from '../c30/c3016';
import { Component3017 } from '../c30/c3017';
import { Component3018 } from '../c30/c3018';

interface Item1005<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1005 { Compact, Expanded, Hidden }

export interface Component1005Props extends BaseProps {
  label?: string;
  initialMode?: Mode1005;
  children?: ReactNode;
}

function computeItems1005(seed: number, size: number): Item1005[] {
  const items: Item1005[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 773) % 997 });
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

export function Component1005({ id, depth, className, onSelect, label = 'Component 1005', initialMode = Mode1005.Compact }: Component1005Props) {
  const [mode, setMode] = useState<Mode1005>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1005(773, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1005.Compact ? Mode1005.Expanded : Mode1005.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1005.Hidden) return null;

  return (
    <section className={classNames('component-1005', className, mode === Mode1005.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1005.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3016 id={id + '-3016'} depth={depth + 1} onSelect={onSelect} />
        <Component3017 id={id + '-3017'} depth={depth + 1} onSelect={onSelect} />
        <Component3018 id={id + '-3018'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
