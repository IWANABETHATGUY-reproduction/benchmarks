import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component304 } from '../c3/c304';
import { Component305 } from '../c3/c305';
import { Component306 } from '../c3/c306';

interface Item101<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode101 { Compact, Expanded, Hidden }

export interface Component101Props extends BaseProps {
  label?: string;
  initialMode?: Mode101;
  children?: ReactNode;
}

function computeItems101(seed: number, size: number): Item101[] {
  const items: Item101[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 116) % 997 });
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

export function Component101({ id, depth, className, onSelect, label = 'Component 101', initialMode = Mode101.Compact }: Component101Props) {
  const [mode, setMode] = useState<Mode101>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems101(116, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode101.Compact ? Mode101.Expanded : Mode101.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode101.Hidden) return null;

  return (
    <section className={classNames('component-101', className, mode === Mode101.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode101.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component304 id={id + '-304'} depth={depth + 1} onSelect={onSelect} />
        <Component305 id={id + '-305'} depth={depth + 1} onSelect={onSelect} />
        <Component306 id={id + '-306'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
