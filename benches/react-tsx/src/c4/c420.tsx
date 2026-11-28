import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1261 } from '../c12/c1261';
import { Component1262 } from '../c12/c1262';
import { Component1263 } from '../c12/c1263';

interface Item420<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode420 { Compact, Expanded, Hidden }

export interface Component420Props extends BaseProps {
  label?: string;
  initialMode?: Mode420;
  children?: ReactNode;
}

function computeItems420(seed: number, size: number): Item420[] {
  const items: Item420[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 755) % 997 });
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

export function Component420({ id, depth, className, onSelect, label = 'Component 420', initialMode = Mode420.Compact }: Component420Props) {
  const [mode, setMode] = useState<Mode420>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems420(755, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode420.Compact ? Mode420.Expanded : Mode420.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode420.Hidden) return null;

  return (
    <section className={classNames('component-420', className, mode === Mode420.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode420.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1261 id={id + '-1261'} depth={depth + 1} onSelect={onSelect} />
        <Component1262 id={id + '-1262'} depth={depth + 1} onSelect={onSelect} />
        <Component1263 id={id + '-1263'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
