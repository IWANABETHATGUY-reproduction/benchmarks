import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component676 } from '../c6/c676';
import { Component677 } from '../c6/c677';
import { Component678 } from '../c6/c678';

interface Item225<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode225 { Compact, Expanded, Hidden }

export interface Component225Props extends BaseProps {
  label?: string;
  initialMode?: Mode225;
  children?: ReactNode;
}

function computeItems225(seed: number, size: number): Item225[] {
  const items: Item225[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 798) % 997 });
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

export function Component225({ id, depth, className, onSelect, label = 'Component 225', initialMode = Mode225.Compact }: Component225Props) {
  const [mode, setMode] = useState<Mode225>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems225(798, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode225.Compact ? Mode225.Expanded : Mode225.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode225.Hidden) return null;

  return (
    <section className={classNames('component-225', className, mode === Mode225.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode225.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component676 id={id + '-676'} depth={depth + 1} onSelect={onSelect} />
        <Component677 id={id + '-677'} depth={depth + 1} onSelect={onSelect} />
        <Component678 id={id + '-678'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
