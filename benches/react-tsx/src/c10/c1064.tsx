import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3193 } from '../c31/c3193';
import { Component3194 } from '../c31/c3194';
import { Component3195 } from '../c31/c3195';

interface Item1064<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1064 { Compact, Expanded, Hidden }

export interface Component1064Props extends BaseProps {
  label?: string;
  initialMode?: Mode1064;
  children?: ReactNode;
}

function computeItems1064(seed: number, size: number): Item1064[] {
  const items: Item1064[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 246) % 997 });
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

export function Component1064({ id, depth, className, onSelect, label = 'Component 1064', initialMode = Mode1064.Compact }: Component1064Props) {
  const [mode, setMode] = useState<Mode1064>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1064(246, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1064.Compact ? Mode1064.Expanded : Mode1064.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1064.Hidden) return null;

  return (
    <section className={classNames('component-1064', className, mode === Mode1064.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1064.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3193 id={id + '-3193'} depth={depth + 1} onSelect={onSelect} />
        <Component3194 id={id + '-3194'} depth={depth + 1} onSelect={onSelect} />
        <Component3195 id={id + '-3195'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
