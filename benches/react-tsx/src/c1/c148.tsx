import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component445 } from '../c4/c445';
import { Component446 } from '../c4/c446';
import { Component447 } from '../c4/c447';

interface Item148<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode148 { Compact, Expanded, Hidden }

export interface Component148Props extends BaseProps {
  label?: string;
  initialMode?: Mode148;
  children?: ReactNode;
}

function computeItems148(seed: number, size: number): Item148[] {
  const items: Item148[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 148) % 997 });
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

export function Component148({ id, depth, className, onSelect, label = 'Component 148', initialMode = Mode148.Compact }: Component148Props) {
  const [mode, setMode] = useState<Mode148>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems148(148, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode148.Compact ? Mode148.Expanded : Mode148.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode148.Hidden) return null;

  return (
    <section className={classNames('component-148', className, mode === Mode148.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode148.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component445 id={id + '-445'} depth={depth + 1} onSelect={onSelect} />
        <Component446 id={id + '-446'} depth={depth + 1} onSelect={onSelect} />
        <Component447 id={id + '-447'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
