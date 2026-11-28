import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3019 } from '../c30/c3019';
import { Component3020 } from '../c30/c3020';
import { Component3021 } from '../c30/c3021';

interface Item1006<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1006 { Compact, Expanded, Hidden }

export interface Component1006Props extends BaseProps {
  label?: string;
  initialMode?: Mode1006;
  children?: ReactNode;
}

function computeItems1006(seed: number, size: number): Item1006[] {
  const items: Item1006[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 138) % 997 });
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

export function Component1006({ id, depth, className, onSelect, label = 'Component 1006', initialMode = Mode1006.Compact }: Component1006Props) {
  const [mode, setMode] = useState<Mode1006>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1006(138, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1006.Compact ? Mode1006.Expanded : Mode1006.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1006.Hidden) return null;

  return (
    <section className={classNames('component-1006', className, mode === Mode1006.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1006.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3019 id={id + '-3019'} depth={depth + 1} onSelect={onSelect} />
        <Component3020 id={id + '-3020'} depth={depth + 1} onSelect={onSelect} />
        <Component3021 id={id + '-3021'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
