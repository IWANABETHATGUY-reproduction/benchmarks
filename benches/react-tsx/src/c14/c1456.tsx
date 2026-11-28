import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4369 } from '../c43/c4369';
import { Component4370 } from '../c43/c4370';
import { Component4371 } from '../c43/c4371';

interface Item1456<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1456 { Compact, Expanded, Hidden }

export interface Component1456Props extends BaseProps {
  label?: string;
  initialMode?: Mode1456;
  children?: ReactNode;
}

function computeItems1456(seed: number, size: number): Item1456[] {
  const items: Item1456[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 267) % 997 });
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

export function Component1456({ id, depth, className, onSelect, label = 'Component 1456', initialMode = Mode1456.Compact }: Component1456Props) {
  const [mode, setMode] = useState<Mode1456>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1456(267, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1456.Compact ? Mode1456.Expanded : Mode1456.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1456.Hidden) return null;

  return (
    <section className={classNames('component-1456', className, mode === Mode1456.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1456.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4369 id={id + '-4369'} depth={depth + 1} onSelect={onSelect} />
        <Component4370 id={id + '-4370'} depth={depth + 1} onSelect={onSelect} />
        <Component4371 id={id + '-4371'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
