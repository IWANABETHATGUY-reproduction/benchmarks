import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1591 } from '../c15/c1591';
import { Component1592 } from '../c15/c1592';
import { Component1593 } from '../c15/c1593';

interface Item530<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode530 { Compact, Expanded, Hidden }

export interface Component530Props extends BaseProps {
  label?: string;
  initialMode?: Mode530;
  children?: ReactNode;
}

function computeItems530(seed: number, size: number): Item530[] {
  const items: Item530[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 922) % 997 });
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

export function Component530({ id, depth, className, onSelect, label = 'Component 530', initialMode = Mode530.Compact }: Component530Props) {
  const [mode, setMode] = useState<Mode530>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems530(922, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode530.Compact ? Mode530.Expanded : Mode530.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode530.Hidden) return null;

  return (
    <section className={classNames('component-530', className, mode === Mode530.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode530.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1591 id={id + '-1591'} depth={depth + 1} onSelect={onSelect} />
        <Component1592 id={id + '-1592'} depth={depth + 1} onSelect={onSelect} />
        <Component1593 id={id + '-1593'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
