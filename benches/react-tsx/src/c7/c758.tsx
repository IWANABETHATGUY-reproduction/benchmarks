import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2275 } from '../c22/c2275';
import { Component2276 } from '../c22/c2276';
import { Component2277 } from '../c22/c2277';

interface Item758<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode758 { Compact, Expanded, Hidden }

export interface Component758Props extends BaseProps {
  label?: string;
  initialMode?: Mode758;
  children?: ReactNode;
}

function computeItems758(seed: number, size: number): Item758[] {
  const items: Item758[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 584) % 997 });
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

export function Component758({ id, depth, className, onSelect, label = 'Component 758', initialMode = Mode758.Compact }: Component758Props) {
  const [mode, setMode] = useState<Mode758>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems758(584, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode758.Compact ? Mode758.Expanded : Mode758.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode758.Hidden) return null;

  return (
    <section className={classNames('component-758', className, mode === Mode758.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode758.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2275 id={id + '-2275'} depth={depth + 1} onSelect={onSelect} />
        <Component2276 id={id + '-2276'} depth={depth + 1} onSelect={onSelect} />
        <Component2277 id={id + '-2277'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
