import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3307 } from '../c33/c3307';
import { Component3308 } from '../c33/c3308';
import { Component3309 } from '../c33/c3309';

interface Item1102<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1102 { Compact, Expanded, Hidden }

export interface Component1102Props extends BaseProps {
  label?: string;
  initialMode?: Mode1102;
  children?: ReactNode;
}

function computeItems1102(seed: number, size: number): Item1102[] {
  const items: Item1102[] = [];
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

export function Component1102({ id, depth, className, onSelect, label = 'Component 1102', initialMode = Mode1102.Compact }: Component1102Props) {
  const [mode, setMode] = useState<Mode1102>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1102(138, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1102.Compact ? Mode1102.Expanded : Mode1102.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1102.Hidden) return null;

  return (
    <section className={classNames('component-1102', className, mode === Mode1102.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1102.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3307 id={id + '-3307'} depth={depth + 1} onSelect={onSelect} />
        <Component3308 id={id + '-3308'} depth={depth + 1} onSelect={onSelect} />
        <Component3309 id={id + '-3309'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
