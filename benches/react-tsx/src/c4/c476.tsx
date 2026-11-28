import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1429 } from '../c14/c1429';
import { Component1430 } from '../c14/c1430';
import { Component1431 } from '../c14/c1431';

interface Item476<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode476 { Compact, Expanded, Hidden }

export interface Component476Props extends BaseProps {
  label?: string;
  initialMode?: Mode476;
  children?: ReactNode;
}

function computeItems476(seed: number, size: number): Item476[] {
  const items: Item476[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 531) % 997 });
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

export function Component476({ id, depth, className, onSelect, label = 'Component 476', initialMode = Mode476.Compact }: Component476Props) {
  const [mode, setMode] = useState<Mode476>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems476(531, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode476.Compact ? Mode476.Expanded : Mode476.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode476.Hidden) return null;

  return (
    <section className={classNames('component-476', className, mode === Mode476.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode476.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1429 id={id + '-1429'} depth={depth + 1} onSelect={onSelect} />
        <Component1430 id={id + '-1430'} depth={depth + 1} onSelect={onSelect} />
        <Component1431 id={id + '-1431'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
