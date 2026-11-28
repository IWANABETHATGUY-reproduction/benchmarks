import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2581 } from '../c25/c2581';
import { Component2582 } from '../c25/c2582';
import { Component2583 } from '../c25/c2583';

interface Item860<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode860 { Compact, Expanded, Hidden }

export interface Component860Props extends BaseProps {
  label?: string;
  initialMode?: Mode860;
  children?: ReactNode;
}

function computeItems860(seed: number, size: number): Item860[] {
  const items: Item860[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 703) % 997 });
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

export function Component860({ id, depth, className, onSelect, label = 'Component 860', initialMode = Mode860.Compact }: Component860Props) {
  const [mode, setMode] = useState<Mode860>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems860(703, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode860.Compact ? Mode860.Expanded : Mode860.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode860.Hidden) return null;

  return (
    <section className={classNames('component-860', className, mode === Mode860.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode860.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2581 id={id + '-2581'} depth={depth + 1} onSelect={onSelect} />
        <Component2582 id={id + '-2582'} depth={depth + 1} onSelect={onSelect} />
        <Component2583 id={id + '-2583'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
