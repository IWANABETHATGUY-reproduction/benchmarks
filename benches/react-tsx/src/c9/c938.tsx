import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2815 } from '../c28/c2815';
import { Component2816 } from '../c28/c2816';
import { Component2817 } from '../c28/c2817';

interface Item938<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode938 { Compact, Expanded, Hidden }

export interface Component938Props extends BaseProps {
  label?: string;
  initialMode?: Mode938;
  children?: ReactNode;
}

function computeItems938(seed: number, size: number): Item938[] {
  const items: Item938[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 791) % 997 });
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

export function Component938({ id, depth, className, onSelect, label = 'Component 938', initialMode = Mode938.Compact }: Component938Props) {
  const [mode, setMode] = useState<Mode938>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems938(791, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode938.Compact ? Mode938.Expanded : Mode938.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode938.Hidden) return null;

  return (
    <section className={classNames('component-938', className, mode === Mode938.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode938.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2815 id={id + '-2815'} depth={depth + 1} onSelect={onSelect} />
        <Component2816 id={id + '-2816'} depth={depth + 1} onSelect={onSelect} />
        <Component2817 id={id + '-2817'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
