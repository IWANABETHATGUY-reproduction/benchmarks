import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3286 } from '../c32/c3286';
import { Component3287 } from '../c32/c3287';
import { Component3288 } from '../c32/c3288';

interface Item1095<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1095 { Compact, Expanded, Hidden }

export interface Component1095Props extends BaseProps {
  label?: string;
  initialMode?: Mode1095;
  children?: ReactNode;
}

function computeItems1095(seed: number, size: number): Item1095[] {
  const items: Item1095[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 865) % 997 });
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

export function Component1095({ id, depth, className, onSelect, label = 'Component 1095', initialMode = Mode1095.Compact }: Component1095Props) {
  const [mode, setMode] = useState<Mode1095>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1095(865, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1095.Compact ? Mode1095.Expanded : Mode1095.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1095.Hidden) return null;

  return (
    <section className={classNames('component-1095', className, mode === Mode1095.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1095.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3286 id={id + '-3286'} depth={depth + 1} onSelect={onSelect} />
        <Component3287 id={id + '-3287'} depth={depth + 1} onSelect={onSelect} />
        <Component3288 id={id + '-3288'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
