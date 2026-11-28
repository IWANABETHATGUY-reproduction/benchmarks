import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3112 } from '../c31/c3112';
import { Component3113 } from '../c31/c3113';
import { Component3114 } from '../c31/c3114';

interface Item1037<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1037 { Compact, Expanded, Hidden }

export interface Component1037Props extends BaseProps {
  label?: string;
  initialMode?: Mode1037;
  children?: ReactNode;
}

function computeItems1037(seed: number, size: number): Item1037[] {
  const items: Item1037[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 317) % 997 });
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

export function Component1037({ id, depth, className, onSelect, label = 'Component 1037', initialMode = Mode1037.Compact }: Component1037Props) {
  const [mode, setMode] = useState<Mode1037>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1037(317, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1037.Compact ? Mode1037.Expanded : Mode1037.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1037.Hidden) return null;

  return (
    <section className={classNames('component-1037', className, mode === Mode1037.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1037.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3112 id={id + '-3112'} depth={depth + 1} onSelect={onSelect} />
        <Component3113 id={id + '-3113'} depth={depth + 1} onSelect={onSelect} />
        <Component3114 id={id + '-3114'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
