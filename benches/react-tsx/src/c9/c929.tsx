import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2788 } from '../c27/c2788';
import { Component2789 } from '../c27/c2789';
import { Component2790 } from '../c27/c2790';

interface Item929<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode929 { Compact, Expanded, Hidden }

export interface Component929Props extends BaseProps {
  label?: string;
  initialMode?: Mode929;
  children?: ReactNode;
}

function computeItems929(seed: number, size: number): Item929[] {
  const items: Item929[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 841) % 997 });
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

export function Component929({ id, depth, className, onSelect, label = 'Component 929', initialMode = Mode929.Compact }: Component929Props) {
  const [mode, setMode] = useState<Mode929>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems929(841, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode929.Compact ? Mode929.Expanded : Mode929.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode929.Hidden) return null;

  return (
    <section className={classNames('component-929', className, mode === Mode929.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode929.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2788 id={id + '-2788'} depth={depth + 1} onSelect={onSelect} />
        <Component2789 id={id + '-2789'} depth={depth + 1} onSelect={onSelect} />
        <Component2790 id={id + '-2790'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
