import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1144 } from '../c11/c1144';
import { Component1145 } from '../c11/c1145';
import { Component1146 } from '../c11/c1146';

interface Item381<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode381 { Compact, Expanded, Hidden }

export interface Component381Props extends BaseProps {
  label?: string;
  initialMode?: Mode381;
  children?: ReactNode;
}

function computeItems381(seed: number, size: number): Item381[] {
  const items: Item381[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 585) % 997 });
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

export function Component381({ id, depth, className, onSelect, label = 'Component 381', initialMode = Mode381.Compact }: Component381Props) {
  const [mode, setMode] = useState<Mode381>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems381(585, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode381.Compact ? Mode381.Expanded : Mode381.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode381.Hidden) return null;

  return (
    <section className={classNames('component-381', className, mode === Mode381.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode381.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1144 id={id + '-1144'} depth={depth + 1} onSelect={onSelect} />
        <Component1145 id={id + '-1145'} depth={depth + 1} onSelect={onSelect} />
        <Component1146 id={id + '-1146'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
