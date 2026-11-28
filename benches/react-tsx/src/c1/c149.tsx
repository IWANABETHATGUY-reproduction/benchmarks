import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component448 } from '../c4/c448';
import { Component449 } from '../c4/c449';
import { Component450 } from '../c4/c450';

interface Item149<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode149 { Compact, Expanded, Hidden }

export interface Component149Props extends BaseProps {
  label?: string;
  initialMode?: Mode149;
  children?: ReactNode;
}

function computeItems149(seed: number, size: number): Item149[] {
  const items: Item149[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 821) % 997 });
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

export function Component149({ id, depth, className, onSelect, label = 'Component 149', initialMode = Mode149.Compact }: Component149Props) {
  const [mode, setMode] = useState<Mode149>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems149(821, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode149.Compact ? Mode149.Expanded : Mode149.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode149.Hidden) return null;

  return (
    <section className={classNames('component-149', className, mode === Mode149.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode149.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component448 id={id + '-448'} depth={depth + 1} onSelect={onSelect} />
        <Component449 id={id + '-449'} depth={depth + 1} onSelect={onSelect} />
        <Component450 id={id + '-450'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
