import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2833 } from '../c28/c2833';
import { Component2834 } from '../c28/c2834';
import { Component2835 } from '../c28/c2835';

interface Item944<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode944 { Compact, Expanded, Hidden }

export interface Component944Props extends BaseProps {
  label?: string;
  initialMode?: Mode944;
  children?: ReactNode;
}

function computeItems944(seed: number, size: number): Item944[] {
  const items: Item944[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 389) % 997 });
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

export function Component944({ id, depth, className, onSelect, label = 'Component 944', initialMode = Mode944.Compact }: Component944Props) {
  const [mode, setMode] = useState<Mode944>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems944(389, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode944.Compact ? Mode944.Expanded : Mode944.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode944.Hidden) return null;

  return (
    <section className={classNames('component-944', className, mode === Mode944.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode944.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2833 id={id + '-2833'} depth={depth + 1} onSelect={onSelect} />
        <Component2834 id={id + '-2834'} depth={depth + 1} onSelect={onSelect} />
        <Component2835 id={id + '-2835'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
