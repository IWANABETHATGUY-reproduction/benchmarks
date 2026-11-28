import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4339 } from '../c43/c4339';
import { Component4340 } from '../c43/c4340';
import { Component4341 } from '../c43/c4341';

interface Item1446<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1446 { Compact, Expanded, Hidden }

export interface Component1446Props extends BaseProps {
  label?: string;
  initialMode?: Mode1446;
  children?: ReactNode;
}

function computeItems1446(seed: number, size: number): Item1446[] {
  const items: Item1446[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 379) % 997 });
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

export function Component1446({ id, depth, className, onSelect, label = 'Component 1446', initialMode = Mode1446.Compact }: Component1446Props) {
  const [mode, setMode] = useState<Mode1446>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1446(379, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1446.Compact ? Mode1446.Expanded : Mode1446.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1446.Hidden) return null;

  return (
    <section className={classNames('component-1446', className, mode === Mode1446.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1446.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4339 id={id + '-4339'} depth={depth + 1} onSelect={onSelect} />
        <Component4340 id={id + '-4340'} depth={depth + 1} onSelect={onSelect} />
        <Component4341 id={id + '-4341'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
