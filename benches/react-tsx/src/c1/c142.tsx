import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component427 } from '../c4/c427';
import { Component428 } from '../c4/c428';
import { Component429 } from '../c4/c429';

interface Item142<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode142 { Compact, Expanded, Hidden }

export interface Component142Props extends BaseProps {
  label?: string;
  initialMode?: Mode142;
  children?: ReactNode;
}

function computeItems142(seed: number, size: number): Item142[] {
  const items: Item142[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 329) % 997 });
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

export function Component142({ id, depth, className, onSelect, label = 'Component 142', initialMode = Mode142.Compact }: Component142Props) {
  const [mode, setMode] = useState<Mode142>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems142(329, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode142.Compact ? Mode142.Expanded : Mode142.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode142.Hidden) return null;

  return (
    <section className={classNames('component-142', className, mode === Mode142.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode142.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component427 id={id + '-427'} depth={depth + 1} onSelect={onSelect} />
        <Component428 id={id + '-428'} depth={depth + 1} onSelect={onSelect} />
        <Component429 id={id + '-429'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
