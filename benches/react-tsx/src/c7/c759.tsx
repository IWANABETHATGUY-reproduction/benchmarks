import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2278 } from '../c22/c2278';
import { Component2279 } from '../c22/c2279';
import { Component2280 } from '../c22/c2280';

interface Item759<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode759 { Compact, Expanded, Hidden }

export interface Component759Props extends BaseProps {
  label?: string;
  initialMode?: Mode759;
  children?: ReactNode;
}

function computeItems759(seed: number, size: number): Item759[] {
  const items: Item759[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 119) % 997 });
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

export function Component759({ id, depth, className, onSelect, label = 'Component 759', initialMode = Mode759.Compact }: Component759Props) {
  const [mode, setMode] = useState<Mode759>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems759(119, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode759.Compact ? Mode759.Expanded : Mode759.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode759.Hidden) return null;

  return (
    <section className={classNames('component-759', className, mode === Mode759.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode759.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2278 id={id + '-2278'} depth={depth + 1} onSelect={onSelect} />
        <Component2279 id={id + '-2279'} depth={depth + 1} onSelect={onSelect} />
        <Component2280 id={id + '-2280'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
