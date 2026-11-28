import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2488 } from '../c24/c2488';
import { Component2489 } from '../c24/c2489';
import { Component2490 } from '../c24/c2490';

interface Item829<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode829 { Compact, Expanded, Hidden }

export interface Component829Props extends BaseProps {
  label?: string;
  initialMode?: Mode829;
  children?: ReactNode;
}

function computeItems829(seed: number, size: number): Item829[] {
  const items: Item829[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 440) % 997 });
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

export function Component829({ id, depth, className, onSelect, label = 'Component 829', initialMode = Mode829.Compact }: Component829Props) {
  const [mode, setMode] = useState<Mode829>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems829(440, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode829.Compact ? Mode829.Expanded : Mode829.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode829.Hidden) return null;

  return (
    <section className={classNames('component-829', className, mode === Mode829.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode829.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2488 id={id + '-2488'} depth={depth + 1} onSelect={onSelect} />
        <Component2489 id={id + '-2489'} depth={depth + 1} onSelect={onSelect} />
        <Component2490 id={id + '-2490'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
