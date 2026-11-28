import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4159 } from '../c41/c4159';
import { Component4160 } from '../c41/c4160';
import { Component4161 } from '../c41/c4161';

interface Item1386<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1386 { Compact, Expanded, Hidden }

export interface Component1386Props extends BaseProps {
  label?: string;
  initialMode?: Mode1386;
  children?: ReactNode;
}

function computeItems1386(seed: number, size: number): Item1386[] {
  const items: Item1386[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 36) % 997 });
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

export function Component1386({ id, depth, className, onSelect, label = 'Component 1386', initialMode = Mode1386.Compact }: Component1386Props) {
  const [mode, setMode] = useState<Mode1386>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1386(36, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1386.Compact ? Mode1386.Expanded : Mode1386.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1386.Hidden) return null;

  return (
    <section className={classNames('component-1386', className, mode === Mode1386.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1386.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4159 id={id + '-4159'} depth={depth + 1} onSelect={onSelect} />
        <Component4160 id={id + '-4160'} depth={depth + 1} onSelect={onSelect} />
        <Component4161 id={id + '-4161'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
