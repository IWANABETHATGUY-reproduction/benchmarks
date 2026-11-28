import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component421 } from '../c4/c421';
import { Component422 } from '../c4/c422';
import { Component423 } from '../c4/c423';

interface Item140<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode140 { Compact, Expanded, Hidden }

export interface Component140Props extends BaseProps {
  label?: string;
  initialMode?: Mode140;
  children?: ReactNode;
}

function computeItems140(seed: number, size: number): Item140[] {
  const items: Item140[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 966) % 997 });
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

export function Component140({ id, depth, className, onSelect, label = 'Component 140', initialMode = Mode140.Compact }: Component140Props) {
  const [mode, setMode] = useState<Mode140>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems140(966, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode140.Compact ? Mode140.Expanded : Mode140.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode140.Hidden) return null;

  return (
    <section className={classNames('component-140', className, mode === Mode140.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode140.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component421 id={id + '-421'} depth={depth + 1} onSelect={onSelect} />
        <Component422 id={id + '-422'} depth={depth + 1} onSelect={onSelect} />
        <Component423 id={id + '-423'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
