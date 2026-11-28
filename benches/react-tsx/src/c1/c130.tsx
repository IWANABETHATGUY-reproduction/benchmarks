import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component391 } from '../c3/c391';
import { Component392 } from '../c3/c392';
import { Component393 } from '../c3/c393';

interface Item130<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode130 { Compact, Expanded, Hidden }

export interface Component130Props extends BaseProps {
  label?: string;
  initialMode?: Mode130;
  children?: ReactNode;
}

function computeItems130(seed: number, size: number): Item130[] {
  const items: Item130[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 909) % 997 });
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

export function Component130({ id, depth, className, onSelect, label = 'Component 130', initialMode = Mode130.Compact }: Component130Props) {
  const [mode, setMode] = useState<Mode130>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems130(909, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode130.Compact ? Mode130.Expanded : Mode130.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode130.Hidden) return null;

  return (
    <section className={classNames('component-130', className, mode === Mode130.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode130.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component391 id={id + '-391'} depth={depth + 1} onSelect={onSelect} />
        <Component392 id={id + '-392'} depth={depth + 1} onSelect={onSelect} />
        <Component393 id={id + '-393'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
