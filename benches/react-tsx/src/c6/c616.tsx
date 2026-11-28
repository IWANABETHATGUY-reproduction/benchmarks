import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1849 } from '../c18/c1849';
import { Component1850 } from '../c18/c1850';
import { Component1851 } from '../c18/c1851';

interface Item616<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode616 { Compact, Expanded, Hidden }

export interface Component616Props extends BaseProps {
  label?: string;
  initialMode?: Mode616;
  children?: ReactNode;
}

function computeItems616(seed: number, size: number): Item616[] {
  const items: Item616[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 475) % 997 });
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

export function Component616({ id, depth, className, onSelect, label = 'Component 616', initialMode = Mode616.Compact }: Component616Props) {
  const [mode, setMode] = useState<Mode616>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems616(475, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode616.Compact ? Mode616.Expanded : Mode616.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode616.Hidden) return null;

  return (
    <section className={classNames('component-616', className, mode === Mode616.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode616.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1849 id={id + '-1849'} depth={depth + 1} onSelect={onSelect} />
        <Component1850 id={id + '-1850'} depth={depth + 1} onSelect={onSelect} />
        <Component1851 id={id + '-1851'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
