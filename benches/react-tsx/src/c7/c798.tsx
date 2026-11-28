import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2395 } from '../c23/c2395';
import { Component2396 } from '../c23/c2396';
import { Component2397 } from '../c23/c2397';

interface Item798<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode798 { Compact, Expanded, Hidden }

export interface Component798Props extends BaseProps {
  label?: string;
  initialMode?: Mode798;
  children?: ReactNode;
}

function computeItems798(seed: number, size: number): Item798[] {
  const items: Item798[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 238) % 997 });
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

export function Component798({ id, depth, className, onSelect, label = 'Component 798', initialMode = Mode798.Compact }: Component798Props) {
  const [mode, setMode] = useState<Mode798>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems798(238, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode798.Compact ? Mode798.Expanded : Mode798.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode798.Hidden) return null;

  return (
    <section className={classNames('component-798', className, mode === Mode798.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode798.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2395 id={id + '-2395'} depth={depth + 1} onSelect={onSelect} />
        <Component2396 id={id + '-2396'} depth={depth + 1} onSelect={onSelect} />
        <Component2397 id={id + '-2397'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
