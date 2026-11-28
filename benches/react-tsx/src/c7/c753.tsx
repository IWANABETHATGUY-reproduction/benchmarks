import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2260 } from '../c22/c2260';
import { Component2261 } from '../c22/c2261';
import { Component2262 } from '../c22/c2262';

interface Item753<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode753 { Compact, Expanded, Hidden }

export interface Component753Props extends BaseProps {
  label?: string;
  initialMode?: Mode753;
  children?: ReactNode;
}

function computeItems753(seed: number, size: number): Item753[] {
  const items: Item753[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 635) % 997 });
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

export function Component753({ id, depth, className, onSelect, label = 'Component 753', initialMode = Mode753.Compact }: Component753Props) {
  const [mode, setMode] = useState<Mode753>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems753(635, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode753.Compact ? Mode753.Expanded : Mode753.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode753.Hidden) return null;

  return (
    <section className={classNames('component-753', className, mode === Mode753.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode753.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2260 id={id + '-2260'} depth={depth + 1} onSelect={onSelect} />
        <Component2261 id={id + '-2261'} depth={depth + 1} onSelect={onSelect} />
        <Component2262 id={id + '-2262'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
