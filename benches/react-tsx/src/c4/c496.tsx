import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1489 } from '../c14/c1489';
import { Component1490 } from '../c14/c1490';
import { Component1491 } from '../c14/c1491';

interface Item496<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode496 { Compact, Expanded, Hidden }

export interface Component496Props extends BaseProps {
  label?: string;
  initialMode?: Mode496;
  children?: ReactNode;
}

function computeItems496(seed: number, size: number): Item496[] {
  const items: Item496[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 264) % 997 });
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

export function Component496({ id, depth, className, onSelect, label = 'Component 496', initialMode = Mode496.Compact }: Component496Props) {
  const [mode, setMode] = useState<Mode496>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems496(264, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode496.Compact ? Mode496.Expanded : Mode496.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode496.Hidden) return null;

  return (
    <section className={classNames('component-496', className, mode === Mode496.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode496.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1489 id={id + '-1489'} depth={depth + 1} onSelect={onSelect} />
        <Component1490 id={id + '-1490'} depth={depth + 1} onSelect={onSelect} />
        <Component1491 id={id + '-1491'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
