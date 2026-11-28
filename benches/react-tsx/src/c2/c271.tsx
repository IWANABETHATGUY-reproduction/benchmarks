import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component814 } from '../c8/c814';
import { Component815 } from '../c8/c815';
import { Component816 } from '../c8/c816';

interface Item271<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode271 { Compact, Expanded, Hidden }

export interface Component271Props extends BaseProps {
  label?: string;
  initialMode?: Mode271;
  children?: ReactNode;
}

function computeItems271(seed: number, size: number): Item271[] {
  const items: Item271[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 46) % 997 });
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

export function Component271({ id, depth, className, onSelect, label = 'Component 271', initialMode = Mode271.Compact }: Component271Props) {
  const [mode, setMode] = useState<Mode271>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems271(46, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode271.Compact ? Mode271.Expanded : Mode271.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode271.Hidden) return null;

  return (
    <section className={classNames('component-271', className, mode === Mode271.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode271.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component814 id={id + '-814'} depth={depth + 1} onSelect={onSelect} />
        <Component815 id={id + '-815'} depth={depth + 1} onSelect={onSelect} />
        <Component816 id={id + '-816'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
