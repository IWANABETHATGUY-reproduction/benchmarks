import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4234 } from '../c42/c4234';
import { Component4235 } from '../c42/c4235';
import { Component4236 } from '../c42/c4236';

interface Item1411<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1411 { Compact, Expanded, Hidden }

export interface Component1411Props extends BaseProps {
  label?: string;
  initialMode?: Mode1411;
  children?: ReactNode;
}

function computeItems1411(seed: number, size: number): Item1411[] {
  const items: Item1411[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1411({ id, depth, className, onSelect, label = 'Component 1411', initialMode = Mode1411.Compact }: Component1411Props) {
  const [mode, setMode] = useState<Mode1411>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1411(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1411.Compact ? Mode1411.Expanded : Mode1411.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1411.Hidden) return null;

  return (
    <section className={classNames('component-1411', className, mode === Mode1411.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1411.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4234 id={id + '-4234'} depth={depth + 1} onSelect={onSelect} />
        <Component4235 id={id + '-4235'} depth={depth + 1} onSelect={onSelect} />
        <Component4236 id={id + '-4236'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
