import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1471 } from '../c14/c1471';
import { Component1472 } from '../c14/c1472';
import { Component1473 } from '../c14/c1473';

interface Item490<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode490 { Compact, Expanded, Hidden }

export interface Component490Props extends BaseProps {
  label?: string;
  initialMode?: Mode490;
  children?: ReactNode;
}

function computeItems490(seed: number, size: number): Item490[] {
  const items: Item490[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 486) % 997 });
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

export function Component490({ id, depth, className, onSelect, label = 'Component 490', initialMode = Mode490.Compact }: Component490Props) {
  const [mode, setMode] = useState<Mode490>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems490(486, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode490.Compact ? Mode490.Expanded : Mode490.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode490.Hidden) return null;

  return (
    <section className={classNames('component-490', className, mode === Mode490.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode490.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1471 id={id + '-1471'} depth={depth + 1} onSelect={onSelect} />
        <Component1472 id={id + '-1472'} depth={depth + 1} onSelect={onSelect} />
        <Component1473 id={id + '-1473'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
