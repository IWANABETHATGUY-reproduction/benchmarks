import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component169 } from '../c1/c169';
import { Component170 } from '../c1/c170';
import { Component171 } from '../c1/c171';

interface Item56<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode56 { Compact, Expanded, Hidden }

export interface Component56Props extends BaseProps {
  label?: string;
  initialMode?: Mode56;
  children?: ReactNode;
}

function computeItems56(seed: number, size: number): Item56[] {
  const items: Item56[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 952) % 997 });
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

export function Component56({ id, depth, className, onSelect, label = 'Component 56', initialMode = Mode56.Compact }: Component56Props) {
  const [mode, setMode] = useState<Mode56>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems56(952, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode56.Compact ? Mode56.Expanded : Mode56.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode56.Hidden) return null;

  return (
    <section className={classNames('component-56', className, mode === Mode56.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode56.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component169 id={id + '-169'} depth={depth + 1} onSelect={onSelect} />
        <Component170 id={id + '-170'} depth={depth + 1} onSelect={onSelect} />
        <Component171 id={id + '-171'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
