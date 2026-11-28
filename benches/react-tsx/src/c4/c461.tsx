import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1384 } from '../c13/c1384';
import { Component1385 } from '../c13/c1385';
import { Component1386 } from '../c13/c1386';

interface Item461<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode461 { Compact, Expanded, Hidden }

export interface Component461Props extends BaseProps {
  label?: string;
  initialMode?: Mode461;
  children?: ReactNode;
}

function computeItems461(seed: number, size: number): Item461[] {
  const items: Item461[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 975) % 997 });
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

export function Component461({ id, depth, className, onSelect, label = 'Component 461', initialMode = Mode461.Compact }: Component461Props) {
  const [mode, setMode] = useState<Mode461>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems461(975, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode461.Compact ? Mode461.Expanded : Mode461.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode461.Hidden) return null;

  return (
    <section className={classNames('component-461', className, mode === Mode461.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode461.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1384 id={id + '-1384'} depth={depth + 1} onSelect={onSelect} />
        <Component1385 id={id + '-1385'} depth={depth + 1} onSelect={onSelect} />
        <Component1386 id={id + '-1386'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
