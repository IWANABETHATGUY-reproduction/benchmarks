import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1309 } from '../c13/c1309';
import { Component1310 } from '../c13/c1310';
import { Component1311 } from '../c13/c1311';

interface Item436<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode436 { Compact, Expanded, Hidden }

export interface Component436Props extends BaseProps {
  label?: string;
  initialMode?: Mode436;
  children?: ReactNode;
}

function computeItems436(seed: number, size: number): Item436[] {
  const items: Item436[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 548) % 997 });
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

export function Component436({ id, depth, className, onSelect, label = 'Component 436', initialMode = Mode436.Compact }: Component436Props) {
  const [mode, setMode] = useState<Mode436>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems436(548, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode436.Compact ? Mode436.Expanded : Mode436.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode436.Hidden) return null;

  return (
    <section className={classNames('component-436', className, mode === Mode436.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode436.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1309 id={id + '-1309'} depth={depth + 1} onSelect={onSelect} />
        <Component1310 id={id + '-1310'} depth={depth + 1} onSelect={onSelect} />
        <Component1311 id={id + '-1311'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
