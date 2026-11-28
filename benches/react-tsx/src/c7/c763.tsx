import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2290 } from '../c22/c2290';
import { Component2291 } from '../c22/c2291';
import { Component2292 } from '../c22/c2292';

interface Item763<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode763 { Compact, Expanded, Hidden }

export interface Component763Props extends BaseProps {
  label?: string;
  initialMode?: Mode763;
  children?: ReactNode;
}

function computeItems763(seed: number, size: number): Item763[] {
  const items: Item763[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 348) % 997 });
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

export function Component763({ id, depth, className, onSelect, label = 'Component 763', initialMode = Mode763.Compact }: Component763Props) {
  const [mode, setMode] = useState<Mode763>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems763(348, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode763.Compact ? Mode763.Expanded : Mode763.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode763.Hidden) return null;

  return (
    <section className={classNames('component-763', className, mode === Mode763.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode763.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2290 id={id + '-2290'} depth={depth + 1} onSelect={onSelect} />
        <Component2291 id={id + '-2291'} depth={depth + 1} onSelect={onSelect} />
        <Component2292 id={id + '-2292'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
