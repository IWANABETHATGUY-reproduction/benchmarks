import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2785 } from '../c27/c2785';
import { Component2786 } from '../c27/c2786';
import { Component2787 } from '../c27/c2787';

interface Item928<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode928 { Compact, Expanded, Hidden }

export interface Component928Props extends BaseProps {
  label?: string;
  initialMode?: Mode928;
  children?: ReactNode;
}

function computeItems928(seed: number, size: number): Item928[] {
  const items: Item928[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 824) % 997 });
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

export function Component928({ id, depth, className, onSelect, label = 'Component 928', initialMode = Mode928.Compact }: Component928Props) {
  const [mode, setMode] = useState<Mode928>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems928(824, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode928.Compact ? Mode928.Expanded : Mode928.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode928.Hidden) return null;

  return (
    <section className={classNames('component-928', className, mode === Mode928.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode928.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2785 id={id + '-2785'} depth={depth + 1} onSelect={onSelect} />
        <Component2786 id={id + '-2786'} depth={depth + 1} onSelect={onSelect} />
        <Component2787 id={id + '-2787'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
