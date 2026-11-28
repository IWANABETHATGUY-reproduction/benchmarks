import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4294 } from '../c42/c4294';
import { Component4295 } from '../c42/c4295';
import { Component4296 } from '../c42/c4296';

interface Item1431<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1431 { Compact, Expanded, Hidden }

export interface Component1431Props extends BaseProps {
  label?: string;
  initialMode?: Mode1431;
  children?: ReactNode;
}

function computeItems1431(seed: number, size: number): Item1431[] {
  const items: Item1431[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 836) % 997 });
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

export function Component1431({ id, depth, className, onSelect, label = 'Component 1431', initialMode = Mode1431.Compact }: Component1431Props) {
  const [mode, setMode] = useState<Mode1431>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1431(836, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1431.Compact ? Mode1431.Expanded : Mode1431.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1431.Hidden) return null;

  return (
    <section className={classNames('component-1431', className, mode === Mode1431.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1431.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4294 id={id + '-4294'} depth={depth + 1} onSelect={onSelect} />
        <Component4295 id={id + '-4295'} depth={depth + 1} onSelect={onSelect} />
        <Component4296 id={id + '-4296'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
