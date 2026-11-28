import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1540 } from '../c15/c1540';
import { Component1541 } from '../c15/c1541';
import { Component1542 } from '../c15/c1542';

interface Item513<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode513 { Compact, Expanded, Hidden }

export interface Component513Props extends BaseProps {
  label?: string;
  initialMode?: Mode513;
  children?: ReactNode;
}

function computeItems513(seed: number, size: number): Item513[] {
  const items: Item513[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 625) % 997 });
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

export function Component513({ id, depth, className, onSelect, label = 'Component 513', initialMode = Mode513.Compact }: Component513Props) {
  const [mode, setMode] = useState<Mode513>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems513(625, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode513.Compact ? Mode513.Expanded : Mode513.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode513.Hidden) return null;

  return (
    <section className={classNames('component-513', className, mode === Mode513.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode513.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1540 id={id + '-1540'} depth={depth + 1} onSelect={onSelect} />
        <Component1541 id={id + '-1541'} depth={depth + 1} onSelect={onSelect} />
        <Component1542 id={id + '-1542'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
