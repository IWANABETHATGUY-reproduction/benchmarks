import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component832 } from '../c8/c832';
import { Component833 } from '../c8/c833';
import { Component834 } from '../c8/c834';

interface Item277<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode277 { Compact, Expanded, Hidden }

export interface Component277Props extends BaseProps {
  label?: string;
  initialMode?: Mode277;
  children?: ReactNode;
}

function computeItems277(seed: number, size: number): Item277[] {
  const items: Item277[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 272) % 997 });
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

export function Component277({ id, depth, className, onSelect, label = 'Component 277', initialMode = Mode277.Compact }: Component277Props) {
  const [mode, setMode] = useState<Mode277>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems277(272, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode277.Compact ? Mode277.Expanded : Mode277.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode277.Hidden) return null;

  return (
    <section className={classNames('component-277', className, mode === Mode277.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode277.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component832 id={id + '-832'} depth={depth + 1} onSelect={onSelect} />
        <Component833 id={id + '-833'} depth={depth + 1} onSelect={onSelect} />
        <Component834 id={id + '-834'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
