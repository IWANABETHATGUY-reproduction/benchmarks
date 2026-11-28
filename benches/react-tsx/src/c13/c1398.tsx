import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4195 } from '../c41/c4195';
import { Component4196 } from '../c41/c4196';
import { Component4197 } from '../c41/c4197';

interface Item1398<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1398 { Compact, Expanded, Hidden }

export interface Component1398Props extends BaseProps {
  label?: string;
  initialMode?: Mode1398;
  children?: ReactNode;
}

function computeItems1398(seed: number, size: number): Item1398[] {
  const items: Item1398[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 393) % 997 });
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

export function Component1398({ id, depth, className, onSelect, label = 'Component 1398', initialMode = Mode1398.Compact }: Component1398Props) {
  const [mode, setMode] = useState<Mode1398>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1398(393, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1398.Compact ? Mode1398.Expanded : Mode1398.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1398.Hidden) return null;

  return (
    <section className={classNames('component-1398', className, mode === Mode1398.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1398.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4195 id={id + '-4195'} depth={depth + 1} onSelect={onSelect} />
        <Component4196 id={id + '-4196'} depth={depth + 1} onSelect={onSelect} />
        <Component4197 id={id + '-4197'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
