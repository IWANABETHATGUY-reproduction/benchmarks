import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1177 } from '../c11/c1177';
import { Component1178 } from '../c11/c1178';
import { Component1179 } from '../c11/c1179';

interface Item392<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode392 { Compact, Expanded, Hidden }

export interface Component392Props extends BaseProps {
  label?: string;
  initialMode?: Mode392;
  children?: ReactNode;
}

function computeItems392(seed: number, size: number): Item392[] {
  const items: Item392[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 585) % 997 });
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

export function Component392({ id, depth, className, onSelect, label = 'Component 392', initialMode = Mode392.Compact }: Component392Props) {
  const [mode, setMode] = useState<Mode392>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems392(585, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode392.Compact ? Mode392.Expanded : Mode392.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode392.Hidden) return null;

  return (
    <section className={classNames('component-392', className, mode === Mode392.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode392.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1177 id={id + '-1177'} depth={depth + 1} onSelect={onSelect} />
        <Component1178 id={id + '-1178'} depth={depth + 1} onSelect={onSelect} />
        <Component1179 id={id + '-1179'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
