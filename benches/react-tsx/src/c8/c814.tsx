import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2443 } from '../c24/c2443';
import { Component2444 } from '../c24/c2444';
import { Component2445 } from '../c24/c2445';

interface Item814<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode814 { Compact, Expanded, Hidden }

export interface Component814Props extends BaseProps {
  label?: string;
  initialMode?: Mode814;
  children?: ReactNode;
}

function computeItems814(seed: number, size: number): Item814[] {
  const items: Item814[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 171) % 997 });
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

export function Component814({ id, depth, className, onSelect, label = 'Component 814', initialMode = Mode814.Compact }: Component814Props) {
  const [mode, setMode] = useState<Mode814>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems814(171, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode814.Compact ? Mode814.Expanded : Mode814.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode814.Hidden) return null;

  return (
    <section className={classNames('component-814', className, mode === Mode814.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode814.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2443 id={id + '-2443'} depth={depth + 1} onSelect={onSelect} />
        <Component2444 id={id + '-2444'} depth={depth + 1} onSelect={onSelect} />
        <Component2445 id={id + '-2445'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
