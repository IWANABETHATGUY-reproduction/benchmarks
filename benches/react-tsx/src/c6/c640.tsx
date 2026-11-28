import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1921 } from '../c19/c1921';
import { Component1922 } from '../c19/c1922';
import { Component1923 } from '../c19/c1923';

interface Item640<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode640 { Compact, Expanded, Hidden }

export interface Component640Props extends BaseProps {
  label?: string;
  initialMode?: Mode640;
  children?: ReactNode;
}

function computeItems640(seed: number, size: number): Item640[] {
  const items: Item640[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 795) % 997 });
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

export function Component640({ id, depth, className, onSelect, label = 'Component 640', initialMode = Mode640.Compact }: Component640Props) {
  const [mode, setMode] = useState<Mode640>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems640(795, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode640.Compact ? Mode640.Expanded : Mode640.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode640.Hidden) return null;

  return (
    <section className={classNames('component-640', className, mode === Mode640.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode640.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1921 id={id + '-1921'} depth={depth + 1} onSelect={onSelect} />
        <Component1922 id={id + '-1922'} depth={depth + 1} onSelect={onSelect} />
        <Component1923 id={id + '-1923'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
