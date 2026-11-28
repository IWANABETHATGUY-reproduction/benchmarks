import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component949 } from '../c9/c949';
import { Component950 } from '../c9/c950';
import { Component951 } from '../c9/c951';

interface Item316<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode316 { Compact, Expanded, Hidden }

export interface Component316Props extends BaseProps {
  label?: string;
  initialMode?: Mode316;
  children?: ReactNode;
}

function computeItems316(seed: number, size: number): Item316[] {
  const items: Item316[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 786) % 997 });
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

export function Component316({ id, depth, className, onSelect, label = 'Component 316', initialMode = Mode316.Compact }: Component316Props) {
  const [mode, setMode] = useState<Mode316>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems316(786, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode316.Compact ? Mode316.Expanded : Mode316.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode316.Hidden) return null;

  return (
    <section className={classNames('component-316', className, mode === Mode316.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode316.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component949 id={id + '-949'} depth={depth + 1} onSelect={onSelect} />
        <Component950 id={id + '-950'} depth={depth + 1} onSelect={onSelect} />
        <Component951 id={id + '-951'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
