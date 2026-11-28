import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4069 } from '../c40/c4069';
import { Component4070 } from '../c40/c4070';
import { Component4071 } from '../c40/c4071';

interface Item1356<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1356 { Compact, Expanded, Hidden }

export interface Component1356Props extends BaseProps {
  label?: string;
  initialMode?: Mode1356;
  children?: ReactNode;
}

function computeItems1356(seed: number, size: number): Item1356[] {
  const items: Item1356[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 287) % 997 });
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

export function Component1356({ id, depth, className, onSelect, label = 'Component 1356', initialMode = Mode1356.Compact }: Component1356Props) {
  const [mode, setMode] = useState<Mode1356>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1356(287, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1356.Compact ? Mode1356.Expanded : Mode1356.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1356.Hidden) return null;

  return (
    <section className={classNames('component-1356', className, mode === Mode1356.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1356.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4069 id={id + '-4069'} depth={depth + 1} onSelect={onSelect} />
        <Component4070 id={id + '-4070'} depth={depth + 1} onSelect={onSelect} />
        <Component4071 id={id + '-4071'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
