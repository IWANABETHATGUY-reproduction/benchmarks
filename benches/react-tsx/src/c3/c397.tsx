import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1192 } from '../c11/c1192';
import { Component1193 } from '../c11/c1193';
import { Component1194 } from '../c11/c1194';

interface Item397<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode397 { Compact, Expanded, Hidden }

export interface Component397Props extends BaseProps {
  label?: string;
  initialMode?: Mode397;
  children?: ReactNode;
}

function computeItems397(seed: number, size: number): Item397[] {
  const items: Item397[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 403) % 997 });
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

export function Component397({ id, depth, className, onSelect, label = 'Component 397', initialMode = Mode397.Compact }: Component397Props) {
  const [mode, setMode] = useState<Mode397>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems397(403, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode397.Compact ? Mode397.Expanded : Mode397.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode397.Hidden) return null;

  return (
    <section className={classNames('component-397', className, mode === Mode397.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode397.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1192 id={id + '-1192'} depth={depth + 1} onSelect={onSelect} />
        <Component1193 id={id + '-1193'} depth={depth + 1} onSelect={onSelect} />
        <Component1194 id={id + '-1194'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
