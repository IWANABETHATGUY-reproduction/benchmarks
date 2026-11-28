import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2611 } from '../c26/c2611';
import { Component2612 } from '../c26/c2612';
import { Component2613 } from '../c26/c2613';

interface Item870<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode870 { Compact, Expanded, Hidden }

export interface Component870Props extends BaseProps {
  label?: string;
  initialMode?: Mode870;
  children?: ReactNode;
}

function computeItems870(seed: number, size: number): Item870[] {
  const items: Item870[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 898) % 997 });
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

export function Component870({ id, depth, className, onSelect, label = 'Component 870', initialMode = Mode870.Compact }: Component870Props) {
  const [mode, setMode] = useState<Mode870>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems870(898, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode870.Compact ? Mode870.Expanded : Mode870.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode870.Hidden) return null;

  return (
    <section className={classNames('component-870', className, mode === Mode870.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode870.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2611 id={id + '-2611'} depth={depth + 1} onSelect={onSelect} />
        <Component2612 id={id + '-2612'} depth={depth + 1} onSelect={onSelect} />
        <Component2613 id={id + '-2613'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
