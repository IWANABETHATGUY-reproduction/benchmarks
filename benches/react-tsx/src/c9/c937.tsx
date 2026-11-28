import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2812 } from '../c28/c2812';
import { Component2813 } from '../c28/c2813';
import { Component2814 } from '../c28/c2814';

interface Item937<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode937 { Compact, Expanded, Hidden }

export interface Component937Props extends BaseProps {
  label?: string;
  initialMode?: Mode937;
  children?: ReactNode;
}

function computeItems937(seed: number, size: number): Item937[] {
  const items: Item937[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 514) % 997 });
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

export function Component937({ id, depth, className, onSelect, label = 'Component 937', initialMode = Mode937.Compact }: Component937Props) {
  const [mode, setMode] = useState<Mode937>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems937(514, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode937.Compact ? Mode937.Expanded : Mode937.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode937.Hidden) return null;

  return (
    <section className={classNames('component-937', className, mode === Mode937.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode937.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2812 id={id + '-2812'} depth={depth + 1} onSelect={onSelect} />
        <Component2813 id={id + '-2813'} depth={depth + 1} onSelect={onSelect} />
        <Component2814 id={id + '-2814'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
