import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2482 } from '../c24/c2482';
import { Component2483 } from '../c24/c2483';
import { Component2484 } from '../c24/c2484';

interface Item827<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode827 { Compact, Expanded, Hidden }

export interface Component827Props extends BaseProps {
  label?: string;
  initialMode?: Mode827;
  children?: ReactNode;
}

function computeItems827(seed: number, size: number): Item827[] {
  const items: Item827[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 371) % 997 });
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

export function Component827({ id, depth, className, onSelect, label = 'Component 827', initialMode = Mode827.Compact }: Component827Props) {
  const [mode, setMode] = useState<Mode827>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems827(371, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode827.Compact ? Mode827.Expanded : Mode827.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode827.Hidden) return null;

  return (
    <section className={classNames('component-827', className, mode === Mode827.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode827.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2482 id={id + '-2482'} depth={depth + 1} onSelect={onSelect} />
        <Component2483 id={id + '-2483'} depth={depth + 1} onSelect={onSelect} />
        <Component2484 id={id + '-2484'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
