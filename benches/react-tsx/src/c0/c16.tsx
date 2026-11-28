import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component49 } from './c49';
import { Component50 } from './c50';
import { Component51 } from './c51';

interface Item16<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode16 { Compact, Expanded, Hidden }

export interface Component16Props extends BaseProps {
  label?: string;
  initialMode?: Mode16;
  children?: ReactNode;
}

function computeItems16(seed: number, size: number): Item16[] {
  const items: Item16[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 489) % 997 });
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

export function Component16({ id, depth, className, onSelect, label = 'Component 16', initialMode = Mode16.Compact }: Component16Props) {
  const [mode, setMode] = useState<Mode16>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems16(489, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode16.Compact ? Mode16.Expanded : Mode16.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode16.Hidden) return null;

  return (
    <section className={classNames('component-16', className, mode === Mode16.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode16.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component49 id={id + '-49'} depth={depth + 1} onSelect={onSelect} />
        <Component50 id={id + '-50'} depth={depth + 1} onSelect={onSelect} />
        <Component51 id={id + '-51'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
