import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3244 } from '../c32/c3244';
import { Component3245 } from '../c32/c3245';
import { Component3246 } from '../c32/c3246';

interface Item1081<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1081 { Compact, Expanded, Hidden }

export interface Component1081Props extends BaseProps {
  label?: string;
  initialMode?: Mode1081;
  children?: ReactNode;
}

function computeItems1081(seed: number, size: number): Item1081[] {
  const items: Item1081[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 534) % 997 });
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

export function Component1081({ id, depth, className, onSelect, label = 'Component 1081', initialMode = Mode1081.Compact }: Component1081Props) {
  const [mode, setMode] = useState<Mode1081>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1081(534, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1081.Compact ? Mode1081.Expanded : Mode1081.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1081.Hidden) return null;

  return (
    <section className={classNames('component-1081', className, mode === Mode1081.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1081.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3244 id={id + '-3244'} depth={depth + 1} onSelect={onSelect} />
        <Component3245 id={id + '-3245'} depth={depth + 1} onSelect={onSelect} />
        <Component3246 id={id + '-3246'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
