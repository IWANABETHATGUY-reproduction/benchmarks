import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component22 } from './c22';
import { Component23 } from './c23';
import { Component24 } from './c24';

interface Item7<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode7 { Compact, Expanded, Hidden }

export interface Component7Props extends BaseProps {
  label?: string;
  initialMode?: Mode7;
  children?: ReactNode;
}

function computeItems7(seed: number, size: number): Item7[] {
  const items: Item7[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 720) % 997 });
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

export function Component7({ id, depth, className, onSelect, label = 'Component 7', initialMode = Mode7.Compact }: Component7Props) {
  const [mode, setMode] = useState<Mode7>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems7(720, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode7.Compact ? Mode7.Expanded : Mode7.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode7.Hidden) return null;

  return (
    <section className={classNames('component-7', className, mode === Mode7.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode7.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component22 id={id + '-22'} depth={depth + 1} onSelect={onSelect} />
        <Component23 id={id + '-23'} depth={depth + 1} onSelect={onSelect} />
        <Component24 id={id + '-24'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
