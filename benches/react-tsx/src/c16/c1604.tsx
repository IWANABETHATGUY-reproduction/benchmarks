import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4813 } from '../c48/c4813';
import { Component4814 } from '../c48/c4814';
import { Component4815 } from '../c48/c4815';

interface Item1604<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1604 { Compact, Expanded, Hidden }

export interface Component1604Props extends BaseProps {
  label?: string;
  initialMode?: Mode1604;
  children?: ReactNode;
}

function computeItems1604(seed: number, size: number): Item1604[] {
  const items: Item1604[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 333) % 997 });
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

export function Component1604({ id, depth, className, onSelect, label = 'Component 1604', initialMode = Mode1604.Compact }: Component1604Props) {
  const [mode, setMode] = useState<Mode1604>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1604(333, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1604.Compact ? Mode1604.Expanded : Mode1604.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1604.Hidden) return null;

  return (
    <section className={classNames('component-1604', className, mode === Mode1604.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1604.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4813 id={id + '-4813'} depth={depth + 1} onSelect={onSelect} />
        <Component4814 id={id + '-4814'} depth={depth + 1} onSelect={onSelect} />
        <Component4815 id={id + '-4815'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
