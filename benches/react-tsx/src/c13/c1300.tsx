import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3901 } from '../c39/c3901';
import { Component3902 } from '../c39/c3902';
import { Component3903 } from '../c39/c3903';

interface Item1300<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1300 { Compact, Expanded, Hidden }

export interface Component1300Props extends BaseProps {
  label?: string;
  initialMode?: Mode1300;
  children?: ReactNode;
}

function computeItems1300(seed: number, size: number): Item1300[] {
  const items: Item1300[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 148) % 997 });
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

export function Component1300({ id, depth, className, onSelect, label = 'Component 1300', initialMode = Mode1300.Compact }: Component1300Props) {
  const [mode, setMode] = useState<Mode1300>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1300(148, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1300.Compact ? Mode1300.Expanded : Mode1300.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1300.Hidden) return null;

  return (
    <section className={classNames('component-1300', className, mode === Mode1300.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1300.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3901 id={id + '-3901'} depth={depth + 1} onSelect={onSelect} />
        <Component3902 id={id + '-3902'} depth={depth + 1} onSelect={onSelect} />
        <Component3903 id={id + '-3903'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
