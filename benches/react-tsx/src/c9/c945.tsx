import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2836 } from '../c28/c2836';
import { Component2837 } from '../c28/c2837';
import { Component2838 } from '../c28/c2838';

interface Item945<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode945 { Compact, Expanded, Hidden }

export interface Component945Props extends BaseProps {
  label?: string;
  initialMode?: Mode945;
  children?: ReactNode;
}

function computeItems945(seed: number, size: number): Item945[] {
  const items: Item945[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 914) % 997 });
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

export function Component945({ id, depth, className, onSelect, label = 'Component 945', initialMode = Mode945.Compact }: Component945Props) {
  const [mode, setMode] = useState<Mode945>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems945(914, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode945.Compact ? Mode945.Expanded : Mode945.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode945.Hidden) return null;

  return (
    <section className={classNames('component-945', className, mode === Mode945.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode945.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2836 id={id + '-2836'} depth={depth + 1} onSelect={onSelect} />
        <Component2837 id={id + '-2837'} depth={depth + 1} onSelect={onSelect} />
        <Component2838 id={id + '-2838'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
