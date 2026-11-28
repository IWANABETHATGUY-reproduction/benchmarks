import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3760 } from '../c37/c3760';
import { Component3761 } from '../c37/c3761';
import { Component3762 } from '../c37/c3762';

interface Item1253<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1253 { Compact, Expanded, Hidden }

export interface Component1253Props extends BaseProps {
  label?: string;
  initialMode?: Mode1253;
  children?: ReactNode;
}

function computeItems1253(seed: number, size: number): Item1253[] {
  const items: Item1253[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 504) % 997 });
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

export function Component1253({ id, depth, className, onSelect, label = 'Component 1253', initialMode = Mode1253.Compact }: Component1253Props) {
  const [mode, setMode] = useState<Mode1253>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1253(504, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1253.Compact ? Mode1253.Expanded : Mode1253.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1253.Hidden) return null;

  return (
    <section className={classNames('component-1253', className, mode === Mode1253.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1253.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3760 id={id + '-3760'} depth={depth + 1} onSelect={onSelect} />
        <Component3761 id={id + '-3761'} depth={depth + 1} onSelect={onSelect} />
        <Component3762 id={id + '-3762'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
