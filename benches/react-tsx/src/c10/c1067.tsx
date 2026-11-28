import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3202 } from '../c32/c3202';
import { Component3203 } from '../c32/c3203';
import { Component3204 } from '../c32/c3204';

interface Item1067<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1067 { Compact, Expanded, Hidden }

export interface Component1067Props extends BaseProps {
  label?: string;
  initialMode?: Mode1067;
  children?: ReactNode;
}

function computeItems1067(seed: number, size: number): Item1067[] {
  const items: Item1067[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 44) % 997 });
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

export function Component1067({ id, depth, className, onSelect, label = 'Component 1067', initialMode = Mode1067.Compact }: Component1067Props) {
  const [mode, setMode] = useState<Mode1067>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1067(44, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1067.Compact ? Mode1067.Expanded : Mode1067.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1067.Hidden) return null;

  return (
    <section className={classNames('component-1067', className, mode === Mode1067.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1067.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3202 id={id + '-3202'} depth={depth + 1} onSelect={onSelect} />
        <Component3203 id={id + '-3203'} depth={depth + 1} onSelect={onSelect} />
        <Component3204 id={id + '-3204'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
