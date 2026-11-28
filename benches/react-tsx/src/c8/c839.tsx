import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2518 } from '../c25/c2518';
import { Component2519 } from '../c25/c2519';
import { Component2520 } from '../c25/c2520';

interface Item839<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode839 { Compact, Expanded, Hidden }

export interface Component839Props extends BaseProps {
  label?: string;
  initialMode?: Mode839;
  children?: ReactNode;
}

function computeItems839(seed: number, size: number): Item839[] {
  const items: Item839[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 672) % 997 });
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

export function Component839({ id, depth, className, onSelect, label = 'Component 839', initialMode = Mode839.Compact }: Component839Props) {
  const [mode, setMode] = useState<Mode839>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems839(672, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode839.Compact ? Mode839.Expanded : Mode839.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode839.Hidden) return null;

  return (
    <section className={classNames('component-839', className, mode === Mode839.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode839.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2518 id={id + '-2518'} depth={depth + 1} onSelect={onSelect} />
        <Component2519 id={id + '-2519'} depth={depth + 1} onSelect={onSelect} />
        <Component2520 id={id + '-2520'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
