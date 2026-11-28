import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3007 } from '../c30/c3007';
import { Component3008 } from '../c30/c3008';
import { Component3009 } from '../c30/c3009';

interface Item1002<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1002 { Compact, Expanded, Hidden }

export interface Component1002Props extends BaseProps {
  label?: string;
  initialMode?: Mode1002;
  children?: ReactNode;
}

function computeItems1002(seed: number, size: number): Item1002[] {
  const items: Item1002[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 822) % 997 });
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

export function Component1002({ id, depth, className, onSelect, label = 'Component 1002', initialMode = Mode1002.Compact }: Component1002Props) {
  const [mode, setMode] = useState<Mode1002>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1002(822, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1002.Compact ? Mode1002.Expanded : Mode1002.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1002.Hidden) return null;

  return (
    <section className={classNames('component-1002', className, mode === Mode1002.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1002.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3007 id={id + '-3007'} depth={depth + 1} onSelect={onSelect} />
        <Component3008 id={id + '-3008'} depth={depth + 1} onSelect={onSelect} />
        <Component3009 id={id + '-3009'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
