import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3217 } from '../c32/c3217';
import { Component3218 } from '../c32/c3218';
import { Component3219 } from '../c32/c3219';

interface Item1072<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1072 { Compact, Expanded, Hidden }

export interface Component1072Props extends BaseProps {
  label?: string;
  initialMode?: Mode1072;
  children?: ReactNode;
}

function computeItems1072(seed: number, size: number): Item1072[] {
  const items: Item1072[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 302) % 997 });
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

export function Component1072({ id, depth, className, onSelect, label = 'Component 1072', initialMode = Mode1072.Compact }: Component1072Props) {
  const [mode, setMode] = useState<Mode1072>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1072(302, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1072.Compact ? Mode1072.Expanded : Mode1072.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1072.Hidden) return null;

  return (
    <section className={classNames('component-1072', className, mode === Mode1072.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1072.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3217 id={id + '-3217'} depth={depth + 1} onSelect={onSelect} />
        <Component3218 id={id + '-3218'} depth={depth + 1} onSelect={onSelect} />
        <Component3219 id={id + '-3219'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
