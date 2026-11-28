import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2437 } from '../c24/c2437';
import { Component2438 } from '../c24/c2438';
import { Component2439 } from '../c24/c2439';

interface Item812<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode812 { Compact, Expanded, Hidden }

export interface Component812Props extends BaseProps {
  label?: string;
  initialMode?: Mode812;
  children?: ReactNode;
}

function computeItems812(seed: number, size: number): Item812[] {
  const items: Item812[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 217) % 997 });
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

export function Component812({ id, depth, className, onSelect, label = 'Component 812', initialMode = Mode812.Compact }: Component812Props) {
  const [mode, setMode] = useState<Mode812>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems812(217, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode812.Compact ? Mode812.Expanded : Mode812.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode812.Hidden) return null;

  return (
    <section className={classNames('component-812', className, mode === Mode812.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode812.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2437 id={id + '-2437'} depth={depth + 1} onSelect={onSelect} />
        <Component2438 id={id + '-2438'} depth={depth + 1} onSelect={onSelect} />
        <Component2439 id={id + '-2439'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
