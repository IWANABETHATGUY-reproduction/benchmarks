import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4945 } from '../c49/c4945';
import { Component4946 } from '../c49/c4946';
import { Component4947 } from '../c49/c4947';

interface Item1648<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1648 { Compact, Expanded, Hidden }

export interface Component1648Props extends BaseProps {
  label?: string;
  initialMode?: Mode1648;
  children?: ReactNode;
}

function computeItems1648(seed: number, size: number): Item1648[] {
  const items: Item1648[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 856) % 997 });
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

export function Component1648({ id, depth, className, onSelect, label = 'Component 1648', initialMode = Mode1648.Compact }: Component1648Props) {
  const [mode, setMode] = useState<Mode1648>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1648(856, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1648.Compact ? Mode1648.Expanded : Mode1648.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1648.Hidden) return null;

  return (
    <section className={classNames('component-1648', className, mode === Mode1648.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1648.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4945 id={id + '-4945'} depth={depth + 1} onSelect={onSelect} />
        <Component4946 id={id + '-4946'} depth={depth + 1} onSelect={onSelect} />
        <Component4947 id={id + '-4947'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
