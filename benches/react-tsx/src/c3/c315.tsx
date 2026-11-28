import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component946 } from '../c9/c946';
import { Component947 } from '../c9/c947';
import { Component948 } from '../c9/c948';

interface Item315<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode315 { Compact, Expanded, Hidden }

export interface Component315Props extends BaseProps {
  label?: string;
  initialMode?: Mode315;
  children?: ReactNode;
}

function computeItems315(seed: number, size: number): Item315[] {
  const items: Item315[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 7) % 997 });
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

export function Component315({ id, depth, className, onSelect, label = 'Component 315', initialMode = Mode315.Compact }: Component315Props) {
  const [mode, setMode] = useState<Mode315>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems315(7, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode315.Compact ? Mode315.Expanded : Mode315.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode315.Hidden) return null;

  return (
    <section className={classNames('component-315', className, mode === Mode315.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode315.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component946 id={id + '-946'} depth={depth + 1} onSelect={onSelect} />
        <Component947 id={id + '-947'} depth={depth + 1} onSelect={onSelect} />
        <Component948 id={id + '-948'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
