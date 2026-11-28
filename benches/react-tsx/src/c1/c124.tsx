import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component373 } from '../c3/c373';
import { Component374 } from '../c3/c374';
import { Component375 } from '../c3/c375';

interface Item124<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode124 { Compact, Expanded, Hidden }

export interface Component124Props extends BaseProps {
  label?: string;
  initialMode?: Mode124;
  children?: ReactNode;
}

function computeItems124(seed: number, size: number): Item124[] {
  const items: Item124[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 149) % 997 });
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

export function Component124({ id, depth, className, onSelect, label = 'Component 124', initialMode = Mode124.Compact }: Component124Props) {
  const [mode, setMode] = useState<Mode124>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems124(149, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode124.Compact ? Mode124.Expanded : Mode124.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode124.Hidden) return null;

  return (
    <section className={classNames('component-124', className, mode === Mode124.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode124.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component373 id={id + '-373'} depth={depth + 1} onSelect={onSelect} />
        <Component374 id={id + '-374'} depth={depth + 1} onSelect={onSelect} />
        <Component375 id={id + '-375'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
