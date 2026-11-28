import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2893 } from '../c28/c2893';
import { Component2894 } from '../c28/c2894';
import { Component2895 } from '../c28/c2895';

interface Item964<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode964 { Compact, Expanded, Hidden }

export interface Component964Props extends BaseProps {
  label?: string;
  initialMode?: Mode964;
  children?: ReactNode;
}

function computeItems964(seed: number, size: number): Item964[] {
  const items: Item964[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 566) % 997 });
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

export function Component964({ id, depth, className, onSelect, label = 'Component 964', initialMode = Mode964.Compact }: Component964Props) {
  const [mode, setMode] = useState<Mode964>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems964(566, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode964.Compact ? Mode964.Expanded : Mode964.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode964.Hidden) return null;

  return (
    <section className={classNames('component-964', className, mode === Mode964.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode964.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2893 id={id + '-2893'} depth={depth + 1} onSelect={onSelect} />
        <Component2894 id={id + '-2894'} depth={depth + 1} onSelect={onSelect} />
        <Component2895 id={id + '-2895'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
