import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2602 } from '../c26/c2602';
import { Component2603 } from '../c26/c2603';
import { Component2604 } from '../c26/c2604';

interface Item867<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode867 { Compact, Expanded, Hidden }

export interface Component867Props extends BaseProps {
  label?: string;
  initialMode?: Mode867;
  children?: ReactNode;
}

function computeItems867(seed: number, size: number): Item867[] {
  const items: Item867[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 637) % 997 });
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

export function Component867({ id, depth, className, onSelect, label = 'Component 867', initialMode = Mode867.Compact }: Component867Props) {
  const [mode, setMode] = useState<Mode867>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems867(637, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode867.Compact ? Mode867.Expanded : Mode867.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode867.Hidden) return null;

  return (
    <section className={classNames('component-867', className, mode === Mode867.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode867.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2602 id={id + '-2602'} depth={depth + 1} onSelect={onSelect} />
        <Component2603 id={id + '-2603'} depth={depth + 1} onSelect={onSelect} />
        <Component2604 id={id + '-2604'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
