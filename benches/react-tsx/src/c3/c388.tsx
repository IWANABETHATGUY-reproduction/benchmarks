import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1165 } from '../c11/c1165';
import { Component1166 } from '../c11/c1166';
import { Component1167 } from '../c11/c1167';

interface Item388<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode388 { Compact, Expanded, Hidden }

export interface Component388Props extends BaseProps {
  label?: string;
  initialMode?: Mode388;
  children?: ReactNode;
}

function computeItems388(seed: number, size: number): Item388[] {
  const items: Item388[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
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

export function Component388({ id, depth, className, onSelect, label = 'Component 388', initialMode = Mode388.Compact }: Component388Props) {
  const [mode, setMode] = useState<Mode388>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems388(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode388.Compact ? Mode388.Expanded : Mode388.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode388.Hidden) return null;

  return (
    <section className={classNames('component-388', className, mode === Mode388.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode388.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1165 id={id + '-1165'} depth={depth + 1} onSelect={onSelect} />
        <Component1166 id={id + '-1166'} depth={depth + 1} onSelect={onSelect} />
        <Component1167 id={id + '-1167'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
