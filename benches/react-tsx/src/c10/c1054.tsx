import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3163 } from '../c31/c3163';
import { Component3164 } from '../c31/c3164';
import { Component3165 } from '../c31/c3165';

interface Item1054<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1054 { Compact, Expanded, Hidden }

export interface Component1054Props extends BaseProps {
  label?: string;
  initialMode?: Mode1054;
  children?: ReactNode;
}

function computeItems1054(seed: number, size: number): Item1054[] {
  const items: Item1054[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 38) % 997 });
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

export function Component1054({ id, depth, className, onSelect, label = 'Component 1054', initialMode = Mode1054.Compact }: Component1054Props) {
  const [mode, setMode] = useState<Mode1054>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1054(38, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1054.Compact ? Mode1054.Expanded : Mode1054.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1054.Hidden) return null;

  return (
    <section className={classNames('component-1054', className, mode === Mode1054.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1054.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3163 id={id + '-3163'} depth={depth + 1} onSelect={onSelect} />
        <Component3164 id={id + '-3164'} depth={depth + 1} onSelect={onSelect} />
        <Component3165 id={id + '-3165'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
