import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3868 } from '../c38/c3868';
import { Component3869 } from '../c38/c3869';
import { Component3870 } from '../c38/c3870';

interface Item1289<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1289 { Compact, Expanded, Hidden }

export interface Component1289Props extends BaseProps {
  label?: string;
  initialMode?: Mode1289;
  children?: ReactNode;
}

function computeItems1289(seed: number, size: number): Item1289[] {
  const items: Item1289[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 118) % 997 });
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

export function Component1289({ id, depth, className, onSelect, label = 'Component 1289', initialMode = Mode1289.Compact }: Component1289Props) {
  const [mode, setMode] = useState<Mode1289>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1289(118, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1289.Compact ? Mode1289.Expanded : Mode1289.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1289.Hidden) return null;

  return (
    <section className={classNames('component-1289', className, mode === Mode1289.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1289.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3868 id={id + '-3868'} depth={depth + 1} onSelect={onSelect} />
        <Component3869 id={id + '-3869'} depth={depth + 1} onSelect={onSelect} />
        <Component3870 id={id + '-3870'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
