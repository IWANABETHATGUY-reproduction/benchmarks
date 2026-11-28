import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1138 } from '../c11/c1138';
import { Component1139 } from '../c11/c1139';
import { Component1140 } from '../c11/c1140';

interface Item379<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode379 { Compact, Expanded, Hidden }

export interface Component379Props extends BaseProps {
  label?: string;
  initialMode?: Mode379;
  children?: ReactNode;
}

function computeItems379(seed: number, size: number): Item379[] {
  const items: Item379[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 290) % 997 });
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

export function Component379({ id, depth, className, onSelect, label = 'Component 379', initialMode = Mode379.Compact }: Component379Props) {
  const [mode, setMode] = useState<Mode379>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems379(290, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode379.Compact ? Mode379.Expanded : Mode379.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode379.Hidden) return null;

  return (
    <section className={classNames('component-379', className, mode === Mode379.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode379.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1138 id={id + '-1138'} depth={depth + 1} onSelect={onSelect} />
        <Component1139 id={id + '-1139'} depth={depth + 1} onSelect={onSelect} />
        <Component1140 id={id + '-1140'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
