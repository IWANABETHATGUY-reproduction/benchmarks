import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1189 } from '../c11/c1189';
import { Component1190 } from '../c11/c1190';
import { Component1191 } from '../c11/c1191';

interface Item396<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode396 { Compact, Expanded, Hidden }

export interface Component396Props extends BaseProps {
  label?: string;
  initialMode?: Mode396;
  children?: ReactNode;
}

function computeItems396(seed: number, size: number): Item396[] {
  const items: Item396[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 517) % 997 });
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

export function Component396({ id, depth, className, onSelect, label = 'Component 396', initialMode = Mode396.Compact }: Component396Props) {
  const [mode, setMode] = useState<Mode396>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems396(517, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode396.Compact ? Mode396.Expanded : Mode396.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode396.Hidden) return null;

  return (
    <section className={classNames('component-396', className, mode === Mode396.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode396.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1189 id={id + '-1189'} depth={depth + 1} onSelect={onSelect} />
        <Component1190 id={id + '-1190'} depth={depth + 1} onSelect={onSelect} />
        <Component1191 id={id + '-1191'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
