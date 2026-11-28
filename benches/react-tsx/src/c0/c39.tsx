import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component118 } from '../c1/c118';
import { Component119 } from '../c1/c119';
import { Component120 } from '../c1/c120';

interface Item39<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode39 { Compact, Expanded, Hidden }

export interface Component39Props extends BaseProps {
  label?: string;
  initialMode?: Mode39;
  children?: ReactNode;
}

function computeItems39(seed: number, size: number): Item39[] {
  const items: Item39[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 323) % 997 });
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

export function Component39({ id, depth, className, onSelect, label = 'Component 39', initialMode = Mode39.Compact }: Component39Props) {
  const [mode, setMode] = useState<Mode39>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems39(323, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode39.Compact ? Mode39.Expanded : Mode39.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode39.Hidden) return null;

  return (
    <section className={classNames('component-39', className, mode === Mode39.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode39.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component118 id={id + '-118'} depth={depth + 1} onSelect={onSelect} />
        <Component119 id={id + '-119'} depth={depth + 1} onSelect={onSelect} />
        <Component120 id={id + '-120'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
