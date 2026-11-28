import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2080 } from '../c20/c2080';
import { Component2081 } from '../c20/c2081';
import { Component2082 } from '../c20/c2082';

interface Item693<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode693 { Compact, Expanded, Hidden }

export interface Component693Props extends BaseProps {
  label?: string;
  initialMode?: Mode693;
  children?: ReactNode;
}

function computeItems693(seed: number, size: number): Item693[] {
  const items: Item693[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 373) % 997 });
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

export function Component693({ id, depth, className, onSelect, label = 'Component 693', initialMode = Mode693.Compact }: Component693Props) {
  const [mode, setMode] = useState<Mode693>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems693(373, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode693.Compact ? Mode693.Expanded : Mode693.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode693.Hidden) return null;

  return (
    <section className={classNames('component-693', className, mode === Mode693.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode693.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2080 id={id + '-2080'} depth={depth + 1} onSelect={onSelect} />
        <Component2081 id={id + '-2081'} depth={depth + 1} onSelect={onSelect} />
        <Component2082 id={id + '-2082'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
