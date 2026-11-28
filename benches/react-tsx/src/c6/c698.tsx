import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2095 } from '../c20/c2095';
import { Component2096 } from '../c20/c2096';
import { Component2097 } from '../c20/c2097';

interface Item698<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode698 { Compact, Expanded, Hidden }

export interface Component698Props extends BaseProps {
  label?: string;
  initialMode?: Mode698;
  children?: ReactNode;
}

function computeItems698(seed: number, size: number): Item698[] {
  const items: Item698[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 448) % 997 });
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

export function Component698({ id, depth, className, onSelect, label = 'Component 698', initialMode = Mode698.Compact }: Component698Props) {
  const [mode, setMode] = useState<Mode698>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems698(448, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode698.Compact ? Mode698.Expanded : Mode698.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode698.Hidden) return null;

  return (
    <section className={classNames('component-698', className, mode === Mode698.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode698.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2095 id={id + '-2095'} depth={depth + 1} onSelect={onSelect} />
        <Component2096 id={id + '-2096'} depth={depth + 1} onSelect={onSelect} />
        <Component2097 id={id + '-2097'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
