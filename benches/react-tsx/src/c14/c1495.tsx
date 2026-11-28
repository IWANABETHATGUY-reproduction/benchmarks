import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4486 } from '../c44/c4486';
import { Component4487 } from '../c44/c4487';
import { Component4488 } from '../c44/c4488';

interface Item1495<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1495 { Compact, Expanded, Hidden }

export interface Component1495Props extends BaseProps {
  label?: string;
  initialMode?: Mode1495;
  children?: ReactNode;
}

function computeItems1495(seed: number, size: number): Item1495[] {
  const items: Item1495[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 58) % 997 });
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

export function Component1495({ id, depth, className, onSelect, label = 'Component 1495', initialMode = Mode1495.Compact }: Component1495Props) {
  const [mode, setMode] = useState<Mode1495>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1495(58, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1495.Compact ? Mode1495.Expanded : Mode1495.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1495.Hidden) return null;

  return (
    <section className={classNames('component-1495', className, mode === Mode1495.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1495.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4486 id={id + '-4486'} depth={depth + 1} onSelect={onSelect} />
        <Component4487 id={id + '-4487'} depth={depth + 1} onSelect={onSelect} />
        <Component4488 id={id + '-4488'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
