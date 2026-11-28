import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1897 } from '../c18/c1897';
import { Component1898 } from '../c18/c1898';
import { Component1899 } from '../c18/c1899';

interface Item632<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode632 { Compact, Expanded, Hidden }

export interface Component632Props extends BaseProps {
  label?: string;
  initialMode?: Mode632;
  children?: ReactNode;
}

function computeItems632(seed: number, size: number): Item632[] {
  const items: Item632[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 708) % 997 });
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

export function Component632({ id, depth, className, onSelect, label = 'Component 632', initialMode = Mode632.Compact }: Component632Props) {
  const [mode, setMode] = useState<Mode632>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems632(708, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode632.Compact ? Mode632.Expanded : Mode632.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode632.Hidden) return null;

  return (
    <section className={classNames('component-632', className, mode === Mode632.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode632.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1897 id={id + '-1897'} depth={depth + 1} onSelect={onSelect} />
        <Component1898 id={id + '-1898'} depth={depth + 1} onSelect={onSelect} />
        <Component1899 id={id + '-1899'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
