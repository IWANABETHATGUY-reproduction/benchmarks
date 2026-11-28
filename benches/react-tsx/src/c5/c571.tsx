import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1714 } from '../c17/c1714';
import { Component1715 } from '../c17/c1715';
import { Component1716 } from '../c17/c1716';

interface Item571<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode571 { Compact, Expanded, Hidden }

export interface Component571Props extends BaseProps {
  label?: string;
  initialMode?: Mode571;
  children?: ReactNode;
}

function computeItems571(seed: number, size: number): Item571[] {
  const items: Item571[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 56) % 997 });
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

export function Component571({ id, depth, className, onSelect, label = 'Component 571', initialMode = Mode571.Compact }: Component571Props) {
  const [mode, setMode] = useState<Mode571>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems571(56, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode571.Compact ? Mode571.Expanded : Mode571.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode571.Hidden) return null;

  return (
    <section className={classNames('component-571', className, mode === Mode571.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode571.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1714 id={id + '-1714'} depth={depth + 1} onSelect={onSelect} />
        <Component1715 id={id + '-1715'} depth={depth + 1} onSelect={onSelect} />
        <Component1716 id={id + '-1716'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
