import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1237 } from '../c12/c1237';
import { Component1238 } from '../c12/c1238';
import { Component1239 } from '../c12/c1239';

interface Item412<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode412 { Compact, Expanded, Hidden }

export interface Component412Props extends BaseProps {
  label?: string;
  initialMode?: Mode412;
  children?: ReactNode;
}

function computeItems412(seed: number, size: number): Item412[] {
  const items: Item412[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 19) % 997 });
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

export function Component412({ id, depth, className, onSelect, label = 'Component 412', initialMode = Mode412.Compact }: Component412Props) {
  const [mode, setMode] = useState<Mode412>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems412(19, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode412.Compact ? Mode412.Expanded : Mode412.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode412.Hidden) return null;

  return (
    <section className={classNames('component-412', className, mode === Mode412.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode412.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1237 id={id + '-1237'} depth={depth + 1} onSelect={onSelect} />
        <Component1238 id={id + '-1238'} depth={depth + 1} onSelect={onSelect} />
        <Component1239 id={id + '-1239'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
