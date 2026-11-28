import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3958 } from '../c39/c3958';
import { Component3959 } from '../c39/c3959';
import { Component3960 } from '../c39/c3960';

interface Item1319<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1319 { Compact, Expanded, Hidden }

export interface Component1319Props extends BaseProps {
  label?: string;
  initialMode?: Mode1319;
  children?: ReactNode;
}

function computeItems1319(seed: number, size: number): Item1319[] {
  const items: Item1319[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 335) % 997 });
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

export function Component1319({ id, depth, className, onSelect, label = 'Component 1319', initialMode = Mode1319.Compact }: Component1319Props) {
  const [mode, setMode] = useState<Mode1319>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1319(335, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1319.Compact ? Mode1319.Expanded : Mode1319.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1319.Hidden) return null;

  return (
    <section className={classNames('component-1319', className, mode === Mode1319.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1319.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3958 id={id + '-3958'} depth={depth + 1} onSelect={onSelect} />
        <Component3959 id={id + '-3959'} depth={depth + 1} onSelect={onSelect} />
        <Component3960 id={id + '-3960'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
