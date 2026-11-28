import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4291 } from '../c42/c4291';
import { Component4292 } from '../c42/c4292';
import { Component4293 } from '../c42/c4293';

interface Item1430<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1430 { Compact, Expanded, Hidden }

export interface Component1430Props extends BaseProps {
  label?: string;
  initialMode?: Mode1430;
  children?: ReactNode;
}

function computeItems1430(seed: number, size: number): Item1430[] {
  const items: Item1430[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 360) % 997 });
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

export function Component1430({ id, depth, className, onSelect, label = 'Component 1430', initialMode = Mode1430.Compact }: Component1430Props) {
  const [mode, setMode] = useState<Mode1430>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1430(360, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1430.Compact ? Mode1430.Expanded : Mode1430.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1430.Hidden) return null;

  return (
    <section className={classNames('component-1430', className, mode === Mode1430.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1430.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4291 id={id + '-4291'} depth={depth + 1} onSelect={onSelect} />
        <Component4292 id={id + '-4292'} depth={depth + 1} onSelect={onSelect} />
        <Component4293 id={id + '-4293'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
