import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2188 } from '../c21/c2188';
import { Component2189 } from '../c21/c2189';
import { Component2190 } from '../c21/c2190';

interface Item729<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode729 { Compact, Expanded, Hidden }

export interface Component729Props extends BaseProps {
  label?: string;
  initialMode?: Mode729;
  children?: ReactNode;
}

function computeItems729(seed: number, size: number): Item729[] {
  const items: Item729[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 254) % 997 });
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

export function Component729({ id, depth, className, onSelect, label = 'Component 729', initialMode = Mode729.Compact }: Component729Props) {
  const [mode, setMode] = useState<Mode729>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems729(254, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode729.Compact ? Mode729.Expanded : Mode729.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode729.Hidden) return null;

  return (
    <section className={classNames('component-729', className, mode === Mode729.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode729.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2188 id={id + '-2188'} depth={depth + 1} onSelect={onSelect} />
        <Component2189 id={id + '-2189'} depth={depth + 1} onSelect={onSelect} />
        <Component2190 id={id + '-2190'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
