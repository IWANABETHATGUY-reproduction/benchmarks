import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1054 } from '../c10/c1054';
import { Component1055 } from '../c10/c1055';
import { Component1056 } from '../c10/c1056';

interface Item351<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode351 { Compact, Expanded, Hidden }

export interface Component351Props extends BaseProps {
  label?: string;
  initialMode?: Mode351;
  children?: ReactNode;
}

function computeItems351(seed: number, size: number): Item351[] {
  const items: Item351[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 13) % 997 });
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

export function Component351({ id, depth, className, onSelect, label = 'Component 351', initialMode = Mode351.Compact }: Component351Props) {
  const [mode, setMode] = useState<Mode351>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems351(13, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode351.Compact ? Mode351.Expanded : Mode351.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode351.Hidden) return null;

  return (
    <section className={classNames('component-351', className, mode === Mode351.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode351.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1054 id={id + '-1054'} depth={depth + 1} onSelect={onSelect} />
        <Component1055 id={id + '-1055'} depth={depth + 1} onSelect={onSelect} />
        <Component1056 id={id + '-1056'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
