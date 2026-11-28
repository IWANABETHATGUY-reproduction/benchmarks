import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component529 } from '../c5/c529';
import { Component530 } from '../c5/c530';
import { Component531 } from '../c5/c531';

interface Item176<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode176 { Compact, Expanded, Hidden }

export interface Component176Props extends BaseProps {
  label?: string;
  initialMode?: Mode176;
  children?: ReactNode;
}

function computeItems176(seed: number, size: number): Item176[] {
  const items: Item176[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 642) % 997 });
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

export function Component176({ id, depth, className, onSelect, label = 'Component 176', initialMode = Mode176.Compact }: Component176Props) {
  const [mode, setMode] = useState<Mode176>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems176(642, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode176.Compact ? Mode176.Expanded : Mode176.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode176.Hidden) return null;

  return (
    <section className={classNames('component-176', className, mode === Mode176.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode176.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component529 id={id + '-529'} depth={depth + 1} onSelect={onSelect} />
        <Component530 id={id + '-530'} depth={depth + 1} onSelect={onSelect} />
        <Component531 id={id + '-531'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
