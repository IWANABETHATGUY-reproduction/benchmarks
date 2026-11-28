import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1942 } from '../c19/c1942';
import { Component1943 } from '../c19/c1943';
import { Component1944 } from '../c19/c1944';

interface Item647<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode647 { Compact, Expanded, Hidden }

export interface Component647Props extends BaseProps {
  label?: string;
  initialMode?: Mode647;
  children?: ReactNode;
}

function computeItems647(seed: number, size: number): Item647[] {
  const items: Item647[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 842) % 997 });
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

export function Component647({ id, depth, className, onSelect, label = 'Component 647', initialMode = Mode647.Compact }: Component647Props) {
  const [mode, setMode] = useState<Mode647>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems647(842, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode647.Compact ? Mode647.Expanded : Mode647.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode647.Hidden) return null;

  return (
    <section className={classNames('component-647', className, mode === Mode647.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode647.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1942 id={id + '-1942'} depth={depth + 1} onSelect={onSelect} />
        <Component1943 id={id + '-1943'} depth={depth + 1} onSelect={onSelect} />
        <Component1944 id={id + '-1944'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
