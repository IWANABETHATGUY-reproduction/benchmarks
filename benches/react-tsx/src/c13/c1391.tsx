import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4174 } from '../c41/c4174';
import { Component4175 } from '../c41/c4175';
import { Component4176 } from '../c41/c4176';

interface Item1391<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1391 { Compact, Expanded, Hidden }

export interface Component1391Props extends BaseProps {
  label?: string;
  initialMode?: Mode1391;
  children?: ReactNode;
}

function computeItems1391(seed: number, size: number): Item1391[] {
  const items: Item1391[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 70) % 997 });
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

export function Component1391({ id, depth, className, onSelect, label = 'Component 1391', initialMode = Mode1391.Compact }: Component1391Props) {
  const [mode, setMode] = useState<Mode1391>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1391(70, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1391.Compact ? Mode1391.Expanded : Mode1391.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1391.Hidden) return null;

  return (
    <section className={classNames('component-1391', className, mode === Mode1391.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1391.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4174 id={id + '-4174'} depth={depth + 1} onSelect={onSelect} />
        <Component4175 id={id + '-4175'} depth={depth + 1} onSelect={onSelect} />
        <Component4176 id={id + '-4176'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
