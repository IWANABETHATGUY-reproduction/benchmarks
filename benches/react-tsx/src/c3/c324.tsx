import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component973 } from '../c9/c973';
import { Component974 } from '../c9/c974';
import { Component975 } from '../c9/c975';

interface Item324<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode324 { Compact, Expanded, Hidden }

export interface Component324Props extends BaseProps {
  label?: string;
  initialMode?: Mode324;
  children?: ReactNode;
}

function computeItems324(seed: number, size: number): Item324[] {
  const items: Item324[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 305) % 997 });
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

export function Component324({ id, depth, className, onSelect, label = 'Component 324', initialMode = Mode324.Compact }: Component324Props) {
  const [mode, setMode] = useState<Mode324>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems324(305, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode324.Compact ? Mode324.Expanded : Mode324.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode324.Hidden) return null;

  return (
    <section className={classNames('component-324', className, mode === Mode324.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode324.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component973 id={id + '-973'} depth={depth + 1} onSelect={onSelect} />
        <Component974 id={id + '-974'} depth={depth + 1} onSelect={onSelect} />
        <Component975 id={id + '-975'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
