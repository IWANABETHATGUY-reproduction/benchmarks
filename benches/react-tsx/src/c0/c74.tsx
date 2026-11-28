import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component223 } from '../c2/c223';
import { Component224 } from '../c2/c224';
import { Component225 } from '../c2/c225';

interface Item74<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode74 { Compact, Expanded, Hidden }

export interface Component74Props extends BaseProps {
  label?: string;
  initialMode?: Mode74;
  children?: ReactNode;
}

function computeItems74(seed: number, size: number): Item74[] {
  const items: Item74[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 977) % 997 });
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

export function Component74({ id, depth, className, onSelect, label = 'Component 74', initialMode = Mode74.Compact }: Component74Props) {
  const [mode, setMode] = useState<Mode74>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems74(977, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode74.Compact ? Mode74.Expanded : Mode74.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode74.Hidden) return null;

  return (
    <section className={classNames('component-74', className, mode === Mode74.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode74.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component223 id={id + '-223'} depth={depth + 1} onSelect={onSelect} />
        <Component224 id={id + '-224'} depth={depth + 1} onSelect={onSelect} />
        <Component225 id={id + '-225'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
