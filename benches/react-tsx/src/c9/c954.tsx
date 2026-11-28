import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2863 } from '../c28/c2863';
import { Component2864 } from '../c28/c2864';
import { Component2865 } from '../c28/c2865';

interface Item954<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode954 { Compact, Expanded, Hidden }

export interface Component954Props extends BaseProps {
  label?: string;
  initialMode?: Mode954;
  children?: ReactNode;
}

function computeItems954(seed: number, size: number): Item954[] {
  const items: Item954[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 820) % 997 });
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

export function Component954({ id, depth, className, onSelect, label = 'Component 954', initialMode = Mode954.Compact }: Component954Props) {
  const [mode, setMode] = useState<Mode954>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems954(820, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode954.Compact ? Mode954.Expanded : Mode954.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode954.Hidden) return null;

  return (
    <section className={classNames('component-954', className, mode === Mode954.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode954.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2863 id={id + '-2863'} depth={depth + 1} onSelect={onSelect} />
        <Component2864 id={id + '-2864'} depth={depth + 1} onSelect={onSelect} />
        <Component2865 id={id + '-2865'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
