import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component871 } from '../c8/c871';
import { Component872 } from '../c8/c872';
import { Component873 } from '../c8/c873';

interface Item290<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode290 { Compact, Expanded, Hidden }

export interface Component290Props extends BaseProps {
  label?: string;
  initialMode?: Mode290;
  children?: ReactNode;
}

function computeItems290(seed: number, size: number): Item290[] {
  const items: Item290[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 647) % 997 });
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

export function Component290({ id, depth, className, onSelect, label = 'Component 290', initialMode = Mode290.Compact }: Component290Props) {
  const [mode, setMode] = useState<Mode290>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems290(647, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode290.Compact ? Mode290.Expanded : Mode290.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode290.Hidden) return null;

  return (
    <section className={classNames('component-290', className, mode === Mode290.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode290.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component871 id={id + '-871'} depth={depth + 1} onSelect={onSelect} />
        <Component872 id={id + '-872'} depth={depth + 1} onSelect={onSelect} />
        <Component873 id={id + '-873'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
