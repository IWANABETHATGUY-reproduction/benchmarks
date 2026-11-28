import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1114 } from '../c11/c1114';
import { Component1115 } from '../c11/c1115';
import { Component1116 } from '../c11/c1116';

interface Item371<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode371 { Compact, Expanded, Hidden }

export interface Component371Props extends BaseProps {
  label?: string;
  initialMode?: Mode371;
  children?: ReactNode;
}

function computeItems371(seed: number, size: number): Item371[] {
  const items: Item371[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 37) % 997 });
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

export function Component371({ id, depth, className, onSelect, label = 'Component 371', initialMode = Mode371.Compact }: Component371Props) {
  const [mode, setMode] = useState<Mode371>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems371(37, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode371.Compact ? Mode371.Expanded : Mode371.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode371.Hidden) return null;

  return (
    <section className={classNames('component-371', className, mode === Mode371.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode371.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1114 id={id + '-1114'} depth={depth + 1} onSelect={onSelect} />
        <Component1115 id={id + '-1115'} depth={depth + 1} onSelect={onSelect} />
        <Component1116 id={id + '-1116'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
