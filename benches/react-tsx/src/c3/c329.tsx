import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component988 } from '../c9/c988';
import { Component989 } from '../c9/c989';
import { Component990 } from '../c9/c990';

interface Item329<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode329 { Compact, Expanded, Hidden }

export interface Component329Props extends BaseProps {
  label?: string;
  initialMode?: Mode329;
  children?: ReactNode;
}

function computeItems329(seed: number, size: number): Item329[] {
  const items: Item329[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 144) % 997 });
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

export function Component329({ id, depth, className, onSelect, label = 'Component 329', initialMode = Mode329.Compact }: Component329Props) {
  const [mode, setMode] = useState<Mode329>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems329(144, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode329.Compact ? Mode329.Expanded : Mode329.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode329.Hidden) return null;

  return (
    <section className={classNames('component-329', className, mode === Mode329.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode329.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component988 id={id + '-988'} depth={depth + 1} onSelect={onSelect} />
        <Component989 id={id + '-989'} depth={depth + 1} onSelect={onSelect} />
        <Component990 id={id + '-990'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
