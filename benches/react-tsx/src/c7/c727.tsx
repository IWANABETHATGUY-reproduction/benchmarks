import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2182 } from '../c21/c2182';
import { Component2183 } from '../c21/c2183';
import { Component2184 } from '../c21/c2184';

interface Item727<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode727 { Compact, Expanded, Hidden }

export interface Component727Props extends BaseProps {
  label?: string;
  initialMode?: Mode727;
  children?: ReactNode;
}

function computeItems727(seed: number, size: number): Item727[] {
  const items: Item727[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 663) % 997 });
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

export function Component727({ id, depth, className, onSelect, label = 'Component 727', initialMode = Mode727.Compact }: Component727Props) {
  const [mode, setMode] = useState<Mode727>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems727(663, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode727.Compact ? Mode727.Expanded : Mode727.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode727.Hidden) return null;

  return (
    <section className={classNames('component-727', className, mode === Mode727.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode727.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2182 id={id + '-2182'} depth={depth + 1} onSelect={onSelect} />
        <Component2183 id={id + '-2183'} depth={depth + 1} onSelect={onSelect} />
        <Component2184 id={id + '-2184'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
