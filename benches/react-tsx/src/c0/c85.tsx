import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component256 } from '../c2/c256';
import { Component257 } from '../c2/c257';
import { Component258 } from '../c2/c258';

interface Item85<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode85 { Compact, Expanded, Hidden }

export interface Component85Props extends BaseProps {
  label?: string;
  initialMode?: Mode85;
  children?: ReactNode;
}

function computeItems85(seed: number, size: number): Item85[] {
  const items: Item85[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 854) % 997 });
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

export function Component85({ id, depth, className, onSelect, label = 'Component 85', initialMode = Mode85.Compact }: Component85Props) {
  const [mode, setMode] = useState<Mode85>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems85(854, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode85.Compact ? Mode85.Expanded : Mode85.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode85.Hidden) return null;

  return (
    <section className={classNames('component-85', className, mode === Mode85.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode85.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component256 id={id + '-256'} depth={depth + 1} onSelect={onSelect} />
        <Component257 id={id + '-257'} depth={depth + 1} onSelect={onSelect} />
        <Component258 id={id + '-258'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
