import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3469 } from '../c34/c3469';
import { Component3470 } from '../c34/c3470';
import { Component3471 } from '../c34/c3471';

interface Item1156<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1156 { Compact, Expanded, Hidden }

export interface Component1156Props extends BaseProps {
  label?: string;
  initialMode?: Mode1156;
  children?: ReactNode;
}

function computeItems1156(seed: number, size: number): Item1156[] {
  const items: Item1156[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 88) % 997 });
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

export function Component1156({ id, depth, className, onSelect, label = 'Component 1156', initialMode = Mode1156.Compact }: Component1156Props) {
  const [mode, setMode] = useState<Mode1156>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1156(88, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1156.Compact ? Mode1156.Expanded : Mode1156.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1156.Hidden) return null;

  return (
    <section className={classNames('component-1156', className, mode === Mode1156.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1156.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3469 id={id + '-3469'} depth={depth + 1} onSelect={onSelect} />
        <Component3470 id={id + '-3470'} depth={depth + 1} onSelect={onSelect} />
        <Component3471 id={id + '-3471'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
