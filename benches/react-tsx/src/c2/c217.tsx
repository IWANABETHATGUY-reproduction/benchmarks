import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component652 } from '../c6/c652';
import { Component653 } from '../c6/c653';
import { Component654 } from '../c6/c654';

interface Item217<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode217 { Compact, Expanded, Hidden }

export interface Component217Props extends BaseProps {
  label?: string;
  initialMode?: Mode217;
  children?: ReactNode;
}

function computeItems217(seed: number, size: number): Item217[] {
  const items: Item217[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 640) % 997 });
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

export function Component217({ id, depth, className, onSelect, label = 'Component 217', initialMode = Mode217.Compact }: Component217Props) {
  const [mode, setMode] = useState<Mode217>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems217(640, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode217.Compact ? Mode217.Expanded : Mode217.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode217.Hidden) return null;

  return (
    <section className={classNames('component-217', className, mode === Mode217.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode217.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component652 id={id + '-652'} depth={depth + 1} onSelect={onSelect} />
        <Component653 id={id + '-653'} depth={depth + 1} onSelect={onSelect} />
        <Component654 id={id + '-654'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
