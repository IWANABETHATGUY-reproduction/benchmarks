import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2272 } from '../c22/c2272';
import { Component2273 } from '../c22/c2273';
import { Component2274 } from '../c22/c2274';

interface Item757<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode757 { Compact, Expanded, Hidden }

export interface Component757Props extends BaseProps {
  label?: string;
  initialMode?: Mode757;
  children?: ReactNode;
}

function computeItems757(seed: number, size: number): Item757[] {
  const items: Item757[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 77) % 997 });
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

export function Component757({ id, depth, className, onSelect, label = 'Component 757', initialMode = Mode757.Compact }: Component757Props) {
  const [mode, setMode] = useState<Mode757>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems757(77, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode757.Compact ? Mode757.Expanded : Mode757.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode757.Hidden) return null;

  return (
    <section className={classNames('component-757', className, mode === Mode757.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode757.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2272 id={id + '-2272'} depth={depth + 1} onSelect={onSelect} />
        <Component2273 id={id + '-2273'} depth={depth + 1} onSelect={onSelect} />
        <Component2274 id={id + '-2274'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
