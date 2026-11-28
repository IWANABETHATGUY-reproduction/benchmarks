import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component418 } from '../c4/c418';
import { Component419 } from '../c4/c419';
import { Component420 } from '../c4/c420';

interface Item139<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode139 { Compact, Expanded, Hidden }

export interface Component139Props extends BaseProps {
  label?: string;
  initialMode?: Mode139;
  children?: ReactNode;
}

function computeItems139(seed: number, size: number): Item139[] {
  const items: Item139[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 930) % 997 });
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

export function Component139({ id, depth, className, onSelect, label = 'Component 139', initialMode = Mode139.Compact }: Component139Props) {
  const [mode, setMode] = useState<Mode139>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems139(930, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode139.Compact ? Mode139.Expanded : Mode139.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode139.Hidden) return null;

  return (
    <section className={classNames('component-139', className, mode === Mode139.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode139.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component418 id={id + '-418'} depth={depth + 1} onSelect={onSelect} />
        <Component419 id={id + '-419'} depth={depth + 1} onSelect={onSelect} />
        <Component420 id={id + '-420'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
