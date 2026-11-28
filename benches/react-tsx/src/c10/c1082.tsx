import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3247 } from '../c32/c3247';
import { Component3248 } from '../c32/c3248';
import { Component3249 } from '../c32/c3249';

interface Item1082<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1082 { Compact, Expanded, Hidden }

export interface Component1082Props extends BaseProps {
  label?: string;
  initialMode?: Mode1082;
  children?: ReactNode;
}

function computeItems1082(seed: number, size: number): Item1082[] {
  const items: Item1082[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 574) % 997 });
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

export function Component1082({ id, depth, className, onSelect, label = 'Component 1082', initialMode = Mode1082.Compact }: Component1082Props) {
  const [mode, setMode] = useState<Mode1082>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1082(574, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1082.Compact ? Mode1082.Expanded : Mode1082.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1082.Hidden) return null;

  return (
    <section className={classNames('component-1082', className, mode === Mode1082.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1082.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3247 id={id + '-3247'} depth={depth + 1} onSelect={onSelect} />
        <Component3248 id={id + '-3248'} depth={depth + 1} onSelect={onSelect} />
        <Component3249 id={id + '-3249'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
