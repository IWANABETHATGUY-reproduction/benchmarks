import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4201 } from '../c42/c4201';
import { Component4202 } from '../c42/c4202';
import { Component4203 } from '../c42/c4203';

interface Item1400<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1400 { Compact, Expanded, Hidden }

export interface Component1400Props extends BaseProps {
  label?: string;
  initialMode?: Mode1400;
  children?: ReactNode;
}

function computeItems1400(seed: number, size: number): Item1400[] {
  const items: Item1400[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 356) % 997 });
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

export function Component1400({ id, depth, className, onSelect, label = 'Component 1400', initialMode = Mode1400.Compact }: Component1400Props) {
  const [mode, setMode] = useState<Mode1400>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1400(356, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1400.Compact ? Mode1400.Expanded : Mode1400.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1400.Hidden) return null;

  return (
    <section className={classNames('component-1400', className, mode === Mode1400.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1400.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4201 id={id + '-4201'} depth={depth + 1} onSelect={onSelect} />
        <Component4202 id={id + '-4202'} depth={depth + 1} onSelect={onSelect} />
        <Component4203 id={id + '-4203'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
