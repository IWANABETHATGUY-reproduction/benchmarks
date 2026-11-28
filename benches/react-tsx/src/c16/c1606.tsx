import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4819 } from '../c48/c4819';
import { Component4820 } from '../c48/c4820';
import { Component4821 } from '../c48/c4821';

interface Item1606<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1606 { Compact, Expanded, Hidden }

export interface Component1606Props extends BaseProps {
  label?: string;
  initialMode?: Mode1606;
  children?: ReactNode;
}

function computeItems1606(seed: number, size: number): Item1606[] {
  const items: Item1606[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 319) % 997 });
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

export function Component1606({ id, depth, className, onSelect, label = 'Component 1606', initialMode = Mode1606.Compact }: Component1606Props) {
  const [mode, setMode] = useState<Mode1606>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1606(319, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1606.Compact ? Mode1606.Expanded : Mode1606.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1606.Hidden) return null;

  return (
    <section className={classNames('component-1606', className, mode === Mode1606.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1606.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4819 id={id + '-4819'} depth={depth + 1} onSelect={onSelect} />
        <Component4820 id={id + '-4820'} depth={depth + 1} onSelect={onSelect} />
        <Component4821 id={id + '-4821'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
