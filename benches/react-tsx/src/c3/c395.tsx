import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1186 } from '../c11/c1186';
import { Component1187 } from '../c11/c1187';
import { Component1188 } from '../c11/c1188';

interface Item395<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode395 { Compact, Expanded, Hidden }

export interface Component395Props extends BaseProps {
  label?: string;
  initialMode?: Mode395;
  children?: ReactNode;
}

function computeItems395(seed: number, size: number): Item395[] {
  const items: Item395[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 608) % 997 });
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

export function Component395({ id, depth, className, onSelect, label = 'Component 395', initialMode = Mode395.Compact }: Component395Props) {
  const [mode, setMode] = useState<Mode395>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems395(608, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode395.Compact ? Mode395.Expanded : Mode395.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode395.Hidden) return null;

  return (
    <section className={classNames('component-395', className, mode === Mode395.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode395.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1186 id={id + '-1186'} depth={depth + 1} onSelect={onSelect} />
        <Component1187 id={id + '-1187'} depth={depth + 1} onSelect={onSelect} />
        <Component1188 id={id + '-1188'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
