import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3706 } from '../c37/c3706';
import { Component3707 } from '../c37/c3707';
import { Component3708 } from '../c37/c3708';

interface Item1235<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1235 { Compact, Expanded, Hidden }

export interface Component1235Props extends BaseProps {
  label?: string;
  initialMode?: Mode1235;
  children?: ReactNode;
}

function computeItems1235(seed: number, size: number): Item1235[] {
  const items: Item1235[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 40) % 997 });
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

export function Component1235({ id, depth, className, onSelect, label = 'Component 1235', initialMode = Mode1235.Compact }: Component1235Props) {
  const [mode, setMode] = useState<Mode1235>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1235(40, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1235.Compact ? Mode1235.Expanded : Mode1235.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1235.Hidden) return null;

  return (
    <section className={classNames('component-1235', className, mode === Mode1235.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1235.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3706 id={id + '-3706'} depth={depth + 1} onSelect={onSelect} />
        <Component3707 id={id + '-3707'} depth={depth + 1} onSelect={onSelect} />
        <Component3708 id={id + '-3708'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
