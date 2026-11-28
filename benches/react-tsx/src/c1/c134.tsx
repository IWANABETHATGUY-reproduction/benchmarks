import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component403 } from '../c4/c403';
import { Component404 } from '../c4/c404';
import { Component405 } from '../c4/c405';

interface Item134<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode134 { Compact, Expanded, Hidden }

export interface Component134Props extends BaseProps {
  label?: string;
  initialMode?: Mode134;
  children?: ReactNode;
}

function computeItems134(seed: number, size: number): Item134[] {
  const items: Item134[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 234) % 997 });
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

export function Component134({ id, depth, className, onSelect, label = 'Component 134', initialMode = Mode134.Compact }: Component134Props) {
  const [mode, setMode] = useState<Mode134>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems134(234, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode134.Compact ? Mode134.Expanded : Mode134.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode134.Hidden) return null;

  return (
    <section className={classNames('component-134', className, mode === Mode134.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode134.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component403 id={id + '-403'} depth={depth + 1} onSelect={onSelect} />
        <Component404 id={id + '-404'} depth={depth + 1} onSelect={onSelect} />
        <Component405 id={id + '-405'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
