import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3565 } from '../c35/c3565';
import { Component3566 } from '../c35/c3566';
import { Component3567 } from '../c35/c3567';

interface Item1188<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1188 { Compact, Expanded, Hidden }

export interface Component1188Props extends BaseProps {
  label?: string;
  initialMode?: Mode1188;
  children?: ReactNode;
}

function computeItems1188(seed: number, size: number): Item1188[] {
  const items: Item1188[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 369) % 997 });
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

export function Component1188({ id, depth, className, onSelect, label = 'Component 1188', initialMode = Mode1188.Compact }: Component1188Props) {
  const [mode, setMode] = useState<Mode1188>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1188(369, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1188.Compact ? Mode1188.Expanded : Mode1188.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1188.Hidden) return null;

  return (
    <section className={classNames('component-1188', className, mode === Mode1188.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1188.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3565 id={id + '-3565'} depth={depth + 1} onSelect={onSelect} />
        <Component3566 id={id + '-3566'} depth={depth + 1} onSelect={onSelect} />
        <Component3567 id={id + '-3567'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
