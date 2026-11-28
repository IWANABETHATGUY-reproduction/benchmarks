import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component55 } from './c55';
import { Component56 } from './c56';
import { Component57 } from './c57';

interface Item18<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode18 { Compact, Expanded, Hidden }

export interface Component18Props extends BaseProps {
  label?: string;
  initialMode?: Mode18;
  children?: ReactNode;
}

function computeItems18(seed: number, size: number): Item18[] {
  const items: Item18[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 394) % 997 });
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

export function Component18({ id, depth, className, onSelect, label = 'Component 18', initialMode = Mode18.Compact }: Component18Props) {
  const [mode, setMode] = useState<Mode18>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems18(394, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode18.Compact ? Mode18.Expanded : Mode18.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode18.Hidden) return null;

  return (
    <section className={classNames('component-18', className, mode === Mode18.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode18.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component55 id={id + '-55'} depth={depth + 1} onSelect={onSelect} />
        <Component56 id={id + '-56'} depth={depth + 1} onSelect={onSelect} />
        <Component57 id={id + '-57'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
