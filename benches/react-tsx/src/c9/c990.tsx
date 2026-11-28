import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2971 } from '../c29/c2971';
import { Component2972 } from '../c29/c2972';
import { Component2973 } from '../c29/c2973';

interface Item990<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode990 { Compact, Expanded, Hidden }

export interface Component990Props extends BaseProps {
  label?: string;
  initialMode?: Mode990;
  children?: ReactNode;
}

function computeItems990(seed: number, size: number): Item990[] {
  const items: Item990[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 443) % 997 });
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

export function Component990({ id, depth, className, onSelect, label = 'Component 990', initialMode = Mode990.Compact }: Component990Props) {
  const [mode, setMode] = useState<Mode990>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems990(443, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode990.Compact ? Mode990.Expanded : Mode990.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode990.Hidden) return null;

  return (
    <section className={classNames('component-990', className, mode === Mode990.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode990.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2971 id={id + '-2971'} depth={depth + 1} onSelect={onSelect} />
        <Component2972 id={id + '-2972'} depth={depth + 1} onSelect={onSelect} />
        <Component2973 id={id + '-2973'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
