import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2128 } from '../c21/c2128';
import { Component2129 } from '../c21/c2129';
import { Component2130 } from '../c21/c2130';

interface Item709<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode709 { Compact, Expanded, Hidden }

export interface Component709Props extends BaseProps {
  label?: string;
  initialMode?: Mode709;
  children?: ReactNode;
}

function computeItems709(seed: number, size: number): Item709[] {
  const items: Item709[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 934) % 997 });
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

export function Component709({ id, depth, className, onSelect, label = 'Component 709', initialMode = Mode709.Compact }: Component709Props) {
  const [mode, setMode] = useState<Mode709>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems709(934, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode709.Compact ? Mode709.Expanded : Mode709.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode709.Hidden) return null;

  return (
    <section className={classNames('component-709', className, mode === Mode709.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode709.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2128 id={id + '-2128'} depth={depth + 1} onSelect={onSelect} />
        <Component2129 id={id + '-2129'} depth={depth + 1} onSelect={onSelect} />
        <Component2130 id={id + '-2130'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
