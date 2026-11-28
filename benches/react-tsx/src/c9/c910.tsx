import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2731 } from '../c27/c2731';
import { Component2732 } from '../c27/c2732';
import { Component2733 } from '../c27/c2733';

interface Item910<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode910 { Compact, Expanded, Hidden }

export interface Component910Props extends BaseProps {
  label?: string;
  initialMode?: Mode910;
  children?: ReactNode;
}

function computeItems910(seed: number, size: number): Item910[] {
  const items: Item910[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 8) % 997 });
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

export function Component910({ id, depth, className, onSelect, label = 'Component 910', initialMode = Mode910.Compact }: Component910Props) {
  const [mode, setMode] = useState<Mode910>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems910(8, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode910.Compact ? Mode910.Expanded : Mode910.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode910.Hidden) return null;

  return (
    <section className={classNames('component-910', className, mode === Mode910.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode910.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2731 id={id + '-2731'} depth={depth + 1} onSelect={onSelect} />
        <Component2732 id={id + '-2732'} depth={depth + 1} onSelect={onSelect} />
        <Component2733 id={id + '-2733'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
