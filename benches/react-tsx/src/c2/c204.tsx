import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component613 } from '../c6/c613';
import { Component614 } from '../c6/c614';
import { Component615 } from '../c6/c615';

interface Item204<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode204 { Compact, Expanded, Hidden }

export interface Component204Props extends BaseProps {
  label?: string;
  initialMode?: Mode204;
  children?: ReactNode;
}

function computeItems204(seed: number, size: number): Item204[] {
  const items: Item204[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 524) % 997 });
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

export function Component204({ id, depth, className, onSelect, label = 'Component 204', initialMode = Mode204.Compact }: Component204Props) {
  const [mode, setMode] = useState<Mode204>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems204(524, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode204.Compact ? Mode204.Expanded : Mode204.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode204.Hidden) return null;

  return (
    <section className={classNames('component-204', className, mode === Mode204.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode204.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component613 id={id + '-613'} depth={depth + 1} onSelect={onSelect} />
        <Component614 id={id + '-614'} depth={depth + 1} onSelect={onSelect} />
        <Component615 id={id + '-615'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
