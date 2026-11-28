import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component436 } from '../c4/c436';
import { Component437 } from '../c4/c437';
import { Component438 } from '../c4/c438';

interface Item145<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode145 { Compact, Expanded, Hidden }

export interface Component145Props extends BaseProps {
  label?: string;
  initialMode?: Mode145;
  children?: ReactNode;
}

function computeItems145(seed: number, size: number): Item145[] {
  const items: Item145[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 783) % 997 });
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

export function Component145({ id, depth, className, onSelect, label = 'Component 145', initialMode = Mode145.Compact }: Component145Props) {
  const [mode, setMode] = useState<Mode145>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems145(783, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode145.Compact ? Mode145.Expanded : Mode145.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode145.Hidden) return null;

  return (
    <section className={classNames('component-145', className, mode === Mode145.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode145.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component436 id={id + '-436'} depth={depth + 1} onSelect={onSelect} />
        <Component437 id={id + '-437'} depth={depth + 1} onSelect={onSelect} />
        <Component438 id={id + '-438'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
