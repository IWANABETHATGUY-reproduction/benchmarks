import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2626 } from '../c26/c2626';
import { Component2627 } from '../c26/c2627';
import { Component2628 } from '../c26/c2628';

interface Item875<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode875 { Compact, Expanded, Hidden }

export interface Component875Props extends BaseProps {
  label?: string;
  initialMode?: Mode875;
  children?: ReactNode;
}

function computeItems875(seed: number, size: number): Item875[] {
  const items: Item875[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 164) % 997 });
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

export function Component875({ id, depth, className, onSelect, label = 'Component 875', initialMode = Mode875.Compact }: Component875Props) {
  const [mode, setMode] = useState<Mode875>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems875(164, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode875.Compact ? Mode875.Expanded : Mode875.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode875.Hidden) return null;

  return (
    <section className={classNames('component-875', className, mode === Mode875.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode875.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2626 id={id + '-2626'} depth={depth + 1} onSelect={onSelect} />
        <Component2627 id={id + '-2627'} depth={depth + 1} onSelect={onSelect} />
        <Component2628 id={id + '-2628'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
