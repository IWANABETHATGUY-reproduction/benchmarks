import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4825 } from '../c48/c4825';
import { Component4826 } from '../c48/c4826';
import { Component4827 } from '../c48/c4827';

interface Item1608<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1608 { Compact, Expanded, Hidden }

export interface Component1608Props extends BaseProps {
  label?: string;
  initialMode?: Mode1608;
  children?: ReactNode;
}

function computeItems1608(seed: number, size: number): Item1608[] {
  const items: Item1608[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 281) % 997 });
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

export function Component1608({ id, depth, className, onSelect, label = 'Component 1608', initialMode = Mode1608.Compact }: Component1608Props) {
  const [mode, setMode] = useState<Mode1608>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1608(281, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1608.Compact ? Mode1608.Expanded : Mode1608.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1608.Hidden) return null;

  return (
    <section className={classNames('component-1608', className, mode === Mode1608.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1608.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4825 id={id + '-4825'} depth={depth + 1} onSelect={onSelect} />
        <Component4826 id={id + '-4826'} depth={depth + 1} onSelect={onSelect} />
        <Component4827 id={id + '-4827'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
