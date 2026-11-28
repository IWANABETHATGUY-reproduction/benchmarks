import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1825 } from '../c18/c1825';
import { Component1826 } from '../c18/c1826';
import { Component1827 } from '../c18/c1827';

interface Item608<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode608 { Compact, Expanded, Hidden }

export interface Component608Props extends BaseProps {
  label?: string;
  initialMode?: Mode608;
  children?: ReactNode;
}

function computeItems608(seed: number, size: number): Item608[] {
  const items: Item608[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 270) % 997 });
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

export function Component608({ id, depth, className, onSelect, label = 'Component 608', initialMode = Mode608.Compact }: Component608Props) {
  const [mode, setMode] = useState<Mode608>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems608(270, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode608.Compact ? Mode608.Expanded : Mode608.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode608.Hidden) return null;

  return (
    <section className={classNames('component-608', className, mode === Mode608.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode608.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1825 id={id + '-1825'} depth={depth + 1} onSelect={onSelect} />
        <Component1826 id={id + '-1826'} depth={depth + 1} onSelect={onSelect} />
        <Component1827 id={id + '-1827'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
