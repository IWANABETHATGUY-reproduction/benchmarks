import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3571 } from '../c35/c3571';
import { Component3572 } from '../c35/c3572';
import { Component3573 } from '../c35/c3573';

interface Item1190<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1190 { Compact, Expanded, Hidden }

export interface Component1190Props extends BaseProps {
  label?: string;
  initialMode?: Mode1190;
  children?: ReactNode;
}

function computeItems1190(seed: number, size: number): Item1190[] {
  const items: Item1190[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 630) % 997 });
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

export function Component1190({ id, depth, className, onSelect, label = 'Component 1190', initialMode = Mode1190.Compact }: Component1190Props) {
  const [mode, setMode] = useState<Mode1190>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1190(630, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1190.Compact ? Mode1190.Expanded : Mode1190.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1190.Hidden) return null;

  return (
    <section className={classNames('component-1190', className, mode === Mode1190.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1190.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3571 id={id + '-3571'} depth={depth + 1} onSelect={onSelect} />
        <Component3572 id={id + '-3572'} depth={depth + 1} onSelect={onSelect} />
        <Component3573 id={id + '-3573'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
