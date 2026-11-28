import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2317 } from '../c23/c2317';
import { Component2318 } from '../c23/c2318';
import { Component2319 } from '../c23/c2319';

interface Item772<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode772 { Compact, Expanded, Hidden }

export interface Component772Props extends BaseProps {
  label?: string;
  initialMode?: Mode772;
  children?: ReactNode;
}

function computeItems772(seed: number, size: number): Item772[] {
  const items: Item772[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 416) % 997 });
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

export function Component772({ id, depth, className, onSelect, label = 'Component 772', initialMode = Mode772.Compact }: Component772Props) {
  const [mode, setMode] = useState<Mode772>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems772(416, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode772.Compact ? Mode772.Expanded : Mode772.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode772.Hidden) return null;

  return (
    <section className={classNames('component-772', className, mode === Mode772.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode772.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2317 id={id + '-2317'} depth={depth + 1} onSelect={onSelect} />
        <Component2318 id={id + '-2318'} depth={depth + 1} onSelect={onSelect} />
        <Component2319 id={id + '-2319'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
