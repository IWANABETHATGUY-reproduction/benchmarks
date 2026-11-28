import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2809 } from '../c28/c2809';
import { Component2810 } from '../c28/c2810';
import { Component2811 } from '../c28/c2811';

interface Item936<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode936 { Compact, Expanded, Hidden }

export interface Component936Props extends BaseProps {
  label?: string;
  initialMode?: Mode936;
  children?: ReactNode;
}

function computeItems936(seed: number, size: number): Item936[] {
  const items: Item936[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 541) % 997 });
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

export function Component936({ id, depth, className, onSelect, label = 'Component 936', initialMode = Mode936.Compact }: Component936Props) {
  const [mode, setMode] = useState<Mode936>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems936(541, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode936.Compact ? Mode936.Expanded : Mode936.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode936.Hidden) return null;

  return (
    <section className={classNames('component-936', className, mode === Mode936.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode936.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2809 id={id + '-2809'} depth={depth + 1} onSelect={onSelect} />
        <Component2810 id={id + '-2810'} depth={depth + 1} onSelect={onSelect} />
        <Component2811 id={id + '-2811'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
