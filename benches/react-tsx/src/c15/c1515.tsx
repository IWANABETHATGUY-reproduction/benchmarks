import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4546 } from '../c45/c4546';
import { Component4547 } from '../c45/c4547';
import { Component4548 } from '../c45/c4548';

interface Item1515<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1515 { Compact, Expanded, Hidden }

export interface Component1515Props extends BaseProps {
  label?: string;
  initialMode?: Mode1515;
  children?: ReactNode;
}

function computeItems1515(seed: number, size: number): Item1515[] {
  const items: Item1515[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 175) % 997 });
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

export function Component1515({ id, depth, className, onSelect, label = 'Component 1515', initialMode = Mode1515.Compact }: Component1515Props) {
  const [mode, setMode] = useState<Mode1515>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1515(175, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1515.Compact ? Mode1515.Expanded : Mode1515.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1515.Hidden) return null;

  return (
    <section className={classNames('component-1515', className, mode === Mode1515.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1515.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4546 id={id + '-4546'} depth={depth + 1} onSelect={onSelect} />
        <Component4547 id={id + '-4547'} depth={depth + 1} onSelect={onSelect} />
        <Component4548 id={id + '-4548'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
