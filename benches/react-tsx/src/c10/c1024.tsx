import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3073 } from '../c30/c3073';
import { Component3074 } from '../c30/c3074';
import { Component3075 } from '../c30/c3075';

interface Item1024<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1024 { Compact, Expanded, Hidden }

export interface Component1024Props extends BaseProps {
  label?: string;
  initialMode?: Mode1024;
  children?: ReactNode;
}

function computeItems1024(seed: number, size: number): Item1024[] {
  const items: Item1024[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 952) % 997 });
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

export function Component1024({ id, depth, className, onSelect, label = 'Component 1024', initialMode = Mode1024.Compact }: Component1024Props) {
  const [mode, setMode] = useState<Mode1024>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1024(952, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1024.Compact ? Mode1024.Expanded : Mode1024.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1024.Hidden) return null;

  return (
    <section className={classNames('component-1024', className, mode === Mode1024.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1024.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3073 id={id + '-3073'} depth={depth + 1} onSelect={onSelect} />
        <Component3074 id={id + '-3074'} depth={depth + 1} onSelect={onSelect} />
        <Component3075 id={id + '-3075'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
