import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4138 } from '../c41/c4138';
import { Component4139 } from '../c41/c4139';
import { Component4140 } from '../c41/c4140';

interface Item1379<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1379 { Compact, Expanded, Hidden }

export interface Component1379Props extends BaseProps {
  label?: string;
  initialMode?: Mode1379;
  children?: ReactNode;
}

function computeItems1379(seed: number, size: number): Item1379[] {
  const items: Item1379[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 565) % 997 });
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

export function Component1379({ id, depth, className, onSelect, label = 'Component 1379', initialMode = Mode1379.Compact }: Component1379Props) {
  const [mode, setMode] = useState<Mode1379>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1379(565, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1379.Compact ? Mode1379.Expanded : Mode1379.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1379.Hidden) return null;

  return (
    <section className={classNames('component-1379', className, mode === Mode1379.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1379.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4138 id={id + '-4138'} depth={depth + 1} onSelect={onSelect} />
        <Component4139 id={id + '-4139'} depth={depth + 1} onSelect={onSelect} />
        <Component4140 id={id + '-4140'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
