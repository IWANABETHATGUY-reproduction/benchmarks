import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4156 } from '../c41/c4156';
import { Component4157 } from '../c41/c4157';
import { Component4158 } from '../c41/c4158';

interface Item1385<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1385 { Compact, Expanded, Hidden }

export interface Component1385Props extends BaseProps {
  label?: string;
  initialMode?: Mode1385;
  children?: ReactNode;
}

function computeItems1385(seed: number, size: number): Item1385[] {
  const items: Item1385[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 326) % 997 });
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

export function Component1385({ id, depth, className, onSelect, label = 'Component 1385', initialMode = Mode1385.Compact }: Component1385Props) {
  const [mode, setMode] = useState<Mode1385>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1385(326, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1385.Compact ? Mode1385.Expanded : Mode1385.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1385.Hidden) return null;

  return (
    <section className={classNames('component-1385', className, mode === Mode1385.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1385.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4156 id={id + '-4156'} depth={depth + 1} onSelect={onSelect} />
        <Component4157 id={id + '-4157'} depth={depth + 1} onSelect={onSelect} />
        <Component4158 id={id + '-4158'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
