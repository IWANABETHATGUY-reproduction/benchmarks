import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4306 } from '../c43/c4306';
import { Component4307 } from '../c43/c4307';
import { Component4308 } from '../c43/c4308';

interface Item1435<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1435 { Compact, Expanded, Hidden }

export interface Component1435Props extends BaseProps {
  label?: string;
  initialMode?: Mode1435;
  children?: ReactNode;
}

function computeItems1435(seed: number, size: number): Item1435[] {
  const items: Item1435[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 87) % 997 });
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

export function Component1435({ id, depth, className, onSelect, label = 'Component 1435', initialMode = Mode1435.Compact }: Component1435Props) {
  const [mode, setMode] = useState<Mode1435>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1435(87, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1435.Compact ? Mode1435.Expanded : Mode1435.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1435.Hidden) return null;

  return (
    <section className={classNames('component-1435', className, mode === Mode1435.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1435.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4306 id={id + '-4306'} depth={depth + 1} onSelect={onSelect} />
        <Component4307 id={id + '-4307'} depth={depth + 1} onSelect={onSelect} />
        <Component4308 id={id + '-4308'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
