import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2506 } from '../c25/c2506';
import { Component2507 } from '../c25/c2507';
import { Component2508 } from '../c25/c2508';

interface Item835<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode835 { Compact, Expanded, Hidden }

export interface Component835Props extends BaseProps {
  label?: string;
  initialMode?: Mode835;
  children?: ReactNode;
}

function computeItems835(seed: number, size: number): Item835[] {
  const items: Item835[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 848) % 997 });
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

export function Component835({ id, depth, className, onSelect, label = 'Component 835', initialMode = Mode835.Compact }: Component835Props) {
  const [mode, setMode] = useState<Mode835>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems835(848, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode835.Compact ? Mode835.Expanded : Mode835.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode835.Hidden) return null;

  return (
    <section className={classNames('component-835', className, mode === Mode835.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode835.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2506 id={id + '-2506'} depth={depth + 1} onSelect={onSelect} />
        <Component2507 id={id + '-2507'} depth={depth + 1} onSelect={onSelect} />
        <Component2508 id={id + '-2508'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
