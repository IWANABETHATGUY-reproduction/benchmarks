import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2824 } from '../c28/c2824';
import { Component2825 } from '../c28/c2825';
import { Component2826 } from '../c28/c2826';

interface Item941<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode941 { Compact, Expanded, Hidden }

export interface Component941Props extends BaseProps {
  label?: string;
  initialMode?: Mode941;
  children?: ReactNode;
}

function computeItems941(seed: number, size: number): Item941[] {
  const items: Item941[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 340) % 997 });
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

export function Component941({ id, depth, className, onSelect, label = 'Component 941', initialMode = Mode941.Compact }: Component941Props) {
  const [mode, setMode] = useState<Mode941>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems941(340, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode941.Compact ? Mode941.Expanded : Mode941.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode941.Hidden) return null;

  return (
    <section className={classNames('component-941', className, mode === Mode941.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode941.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2824 id={id + '-2824'} depth={depth + 1} onSelect={onSelect} />
        <Component2825 id={id + '-2825'} depth={depth + 1} onSelect={onSelect} />
        <Component2826 id={id + '-2826'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
