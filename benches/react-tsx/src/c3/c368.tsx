import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1105 } from '../c11/c1105';
import { Component1106 } from '../c11/c1106';
import { Component1107 } from '../c11/c1107';

interface Item368<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode368 { Compact, Expanded, Hidden }

export interface Component368Props extends BaseProps {
  label?: string;
  initialMode?: Mode368;
  children?: ReactNode;
}

function computeItems368(seed: number, size: number): Item368[] {
  const items: Item368[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 401) % 997 });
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

export function Component368({ id, depth, className, onSelect, label = 'Component 368', initialMode = Mode368.Compact }: Component368Props) {
  const [mode, setMode] = useState<Mode368>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems368(401, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode368.Compact ? Mode368.Expanded : Mode368.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode368.Hidden) return null;

  return (
    <section className={classNames('component-368', className, mode === Mode368.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode368.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1105 id={id + '-1105'} depth={depth + 1} onSelect={onSelect} />
        <Component1106 id={id + '-1106'} depth={depth + 1} onSelect={onSelect} />
        <Component1107 id={id + '-1107'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
