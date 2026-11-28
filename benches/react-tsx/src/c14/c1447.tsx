import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4342 } from '../c43/c4342';
import { Component4343 } from '../c43/c4343';
import { Component4344 } from '../c43/c4344';

interface Item1447<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1447 { Compact, Expanded, Hidden }

export interface Component1447Props extends BaseProps {
  label?: string;
  initialMode?: Mode1447;
  children?: ReactNode;
}

function computeItems1447(seed: number, size: number): Item1447[] {
  const items: Item1447[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 748) % 997 });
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

export function Component1447({ id, depth, className, onSelect, label = 'Component 1447', initialMode = Mode1447.Compact }: Component1447Props) {
  const [mode, setMode] = useState<Mode1447>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1447(748, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1447.Compact ? Mode1447.Expanded : Mode1447.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1447.Hidden) return null;

  return (
    <section className={classNames('component-1447', className, mode === Mode1447.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1447.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4342 id={id + '-4342'} depth={depth + 1} onSelect={onSelect} />
        <Component4343 id={id + '-4343'} depth={depth + 1} onSelect={onSelect} />
        <Component4344 id={id + '-4344'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
