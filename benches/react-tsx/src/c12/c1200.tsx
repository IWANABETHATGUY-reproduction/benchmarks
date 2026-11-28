import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3601 } from '../c36/c3601';
import { Component3602 } from '../c36/c3602';
import { Component3603 } from '../c36/c3603';

interface Item1200<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1200 { Compact, Expanded, Hidden }

export interface Component1200Props extends BaseProps {
  label?: string;
  initialMode?: Mode1200;
  children?: ReactNode;
}

function computeItems1200(seed: number, size: number): Item1200[] {
  const items: Item1200[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 489) % 997 });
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

export function Component1200({ id, depth, className, onSelect, label = 'Component 1200', initialMode = Mode1200.Compact }: Component1200Props) {
  const [mode, setMode] = useState<Mode1200>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1200(489, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1200.Compact ? Mode1200.Expanded : Mode1200.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1200.Hidden) return null;

  return (
    <section className={classNames('component-1200', className, mode === Mode1200.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1200.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3601 id={id + '-3601'} depth={depth + 1} onSelect={onSelect} />
        <Component3602 id={id + '-3602'} depth={depth + 1} onSelect={onSelect} />
        <Component3603 id={id + '-3603'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
