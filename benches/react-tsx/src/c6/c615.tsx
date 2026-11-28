import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1846 } from '../c18/c1846';
import { Component1847 } from '../c18/c1847';
import { Component1848 } from '../c18/c1848';

interface Item615<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode615 { Compact, Expanded, Hidden }

export interface Component615Props extends BaseProps {
  label?: string;
  initialMode?: Mode615;
  children?: ReactNode;
}

function computeItems615(seed: number, size: number): Item615[] {
  const items: Item615[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 479) % 997 });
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

export function Component615({ id, depth, className, onSelect, label = 'Component 615', initialMode = Mode615.Compact }: Component615Props) {
  const [mode, setMode] = useState<Mode615>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems615(479, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode615.Compact ? Mode615.Expanded : Mode615.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode615.Hidden) return null;

  return (
    <section className={classNames('component-615', className, mode === Mode615.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode615.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1846 id={id + '-1846'} depth={depth + 1} onSelect={onSelect} />
        <Component1847 id={id + '-1847'} depth={depth + 1} onSelect={onSelect} />
        <Component1848 id={id + '-1848'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
