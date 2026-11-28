import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2245 } from '../c22/c2245';
import { Component2246 } from '../c22/c2246';
import { Component2247 } from '../c22/c2247';

interface Item748<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode748 { Compact, Expanded, Hidden }

export interface Component748Props extends BaseProps {
  label?: string;
  initialMode?: Mode748;
  children?: ReactNode;
}

function computeItems748(seed: number, size: number): Item748[] {
  const items: Item748[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 74) % 997 });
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

export function Component748({ id, depth, className, onSelect, label = 'Component 748', initialMode = Mode748.Compact }: Component748Props) {
  const [mode, setMode] = useState<Mode748>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems748(74, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode748.Compact ? Mode748.Expanded : Mode748.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode748.Hidden) return null;

  return (
    <section className={classNames('component-748', className, mode === Mode748.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode748.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2245 id={id + '-2245'} depth={depth + 1} onSelect={onSelect} />
        <Component2246 id={id + '-2246'} depth={depth + 1} onSelect={onSelect} />
        <Component2247 id={id + '-2247'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
