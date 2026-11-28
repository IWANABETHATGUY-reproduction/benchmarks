import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component205 } from '../c2/c205';
import { Component206 } from '../c2/c206';
import { Component207 } from '../c2/c207';

interface Item68<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode68 { Compact, Expanded, Hidden }

export interface Component68Props extends BaseProps {
  label?: string;
  initialMode?: Mode68;
  children?: ReactNode;
}

function computeItems68(seed: number, size: number): Item68[] {
  const items: Item68[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 935) % 997 });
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

export function Component68({ id, depth, className, onSelect, label = 'Component 68', initialMode = Mode68.Compact }: Component68Props) {
  const [mode, setMode] = useState<Mode68>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems68(935, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode68.Compact ? Mode68.Expanded : Mode68.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode68.Hidden) return null;

  return (
    <section className={classNames('component-68', className, mode === Mode68.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode68.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component205 id={id + '-205'} depth={depth + 1} onSelect={onSelect} />
        <Component206 id={id + '-206'} depth={depth + 1} onSelect={onSelect} />
        <Component207 id={id + '-207'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
