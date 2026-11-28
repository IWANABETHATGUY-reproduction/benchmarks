import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component325 } from '../c3/c325';
import { Component326 } from '../c3/c326';
import { Component327 } from '../c3/c327';

interface Item108<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode108 { Compact, Expanded, Hidden }

export interface Component108Props extends BaseProps {
  label?: string;
  initialMode?: Mode108;
  children?: ReactNode;
}

function computeItems108(seed: number, size: number): Item108[] {
  const items: Item108[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 954) % 997 });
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

export function Component108({ id, depth, className, onSelect, label = 'Component 108', initialMode = Mode108.Compact }: Component108Props) {
  const [mode, setMode] = useState<Mode108>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems108(954, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode108.Compact ? Mode108.Expanded : Mode108.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode108.Hidden) return null;

  return (
    <section className={classNames('component-108', className, mode === Mode108.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode108.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component325 id={id + '-325'} depth={depth + 1} onSelect={onSelect} />
        <Component326 id={id + '-326'} depth={depth + 1} onSelect={onSelect} />
        <Component327 id={id + '-327'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
