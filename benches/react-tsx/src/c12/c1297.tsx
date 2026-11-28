import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3892 } from '../c38/c3892';
import { Component3893 } from '../c38/c3893';
import { Component3894 } from '../c38/c3894';

interface Item1297<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1297 { Compact, Expanded, Hidden }

export interface Component1297Props extends BaseProps {
  label?: string;
  initialMode?: Mode1297;
  children?: ReactNode;
}

function computeItems1297(seed: number, size: number): Item1297[] {
  const items: Item1297[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 404) % 997 });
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

export function Component1297({ id, depth, className, onSelect, label = 'Component 1297', initialMode = Mode1297.Compact }: Component1297Props) {
  const [mode, setMode] = useState<Mode1297>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1297(404, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1297.Compact ? Mode1297.Expanded : Mode1297.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1297.Hidden) return null;

  return (
    <section className={classNames('component-1297', className, mode === Mode1297.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1297.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3892 id={id + '-3892'} depth={depth + 1} onSelect={onSelect} />
        <Component3893 id={id + '-3893'} depth={depth + 1} onSelect={onSelect} />
        <Component3894 id={id + '-3894'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
