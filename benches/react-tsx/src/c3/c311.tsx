import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component934 } from '../c9/c934';
import { Component935 } from '../c9/c935';
import { Component936 } from '../c9/c936';

interface Item311<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode311 { Compact, Expanded, Hidden }

export interface Component311Props extends BaseProps {
  label?: string;
  initialMode?: Mode311;
  children?: ReactNode;
}

function computeItems311(seed: number, size: number): Item311[] {
  const items: Item311[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 761) % 997 });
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

export function Component311({ id, depth, className, onSelect, label = 'Component 311', initialMode = Mode311.Compact }: Component311Props) {
  const [mode, setMode] = useState<Mode311>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems311(761, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode311.Compact ? Mode311.Expanded : Mode311.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode311.Hidden) return null;

  return (
    <section className={classNames('component-311', className, mode === Mode311.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode311.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component934 id={id + '-934'} depth={depth + 1} onSelect={onSelect} />
        <Component935 id={id + '-935'} depth={depth + 1} onSelect={onSelect} />
        <Component936 id={id + '-936'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
