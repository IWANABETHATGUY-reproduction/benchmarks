import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component250 } from '../c2/c250';
import { Component251 } from '../c2/c251';
import { Component252 } from '../c2/c252';

interface Item83<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode83 { Compact, Expanded, Hidden }

export interface Component83Props extends BaseProps {
  label?: string;
  initialMode?: Mode83;
  children?: ReactNode;
}

function computeItems83(seed: number, size: number): Item83[] {
  const items: Item83[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 76) % 997 });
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

export function Component83({ id, depth, className, onSelect, label = 'Component 83', initialMode = Mode83.Compact }: Component83Props) {
  const [mode, setMode] = useState<Mode83>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems83(76, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode83.Compact ? Mode83.Expanded : Mode83.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode83.Hidden) return null;

  return (
    <section className={classNames('component-83', className, mode === Mode83.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode83.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component250 id={id + '-250'} depth={depth + 1} onSelect={onSelect} />
        <Component251 id={id + '-251'} depth={depth + 1} onSelect={onSelect} />
        <Component252 id={id + '-252'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
