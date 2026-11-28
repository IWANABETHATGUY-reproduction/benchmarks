import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2677 } from '../c26/c2677';
import { Component2678 } from '../c26/c2678';
import { Component2679 } from '../c26/c2679';

interface Item892<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode892 { Compact, Expanded, Hidden }

export interface Component892Props extends BaseProps {
  label?: string;
  initialMode?: Mode892;
  children?: ReactNode;
}

function computeItems892(seed: number, size: number): Item892[] {
  const items: Item892[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 416) % 997 });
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

export function Component892({ id, depth, className, onSelect, label = 'Component 892', initialMode = Mode892.Compact }: Component892Props) {
  const [mode, setMode] = useState<Mode892>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems892(416, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode892.Compact ? Mode892.Expanded : Mode892.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode892.Hidden) return null;

  return (
    <section className={classNames('component-892', className, mode === Mode892.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode892.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2677 id={id + '-2677'} depth={depth + 1} onSelect={onSelect} />
        <Component2678 id={id + '-2678'} depth={depth + 1} onSelect={onSelect} />
        <Component2679 id={id + '-2679'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
