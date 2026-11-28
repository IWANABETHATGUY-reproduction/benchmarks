import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component31 } from './c31';
import { Component32 } from './c32';
import { Component33 } from './c33';

interface Item10<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode10 { Compact, Expanded, Hidden }

export interface Component10Props extends BaseProps {
  label?: string;
  initialMode?: Mode10;
  children?: ReactNode;
}

function computeItems10(seed: number, size: number): Item10[] {
  const items: Item10[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 455) % 997 });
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

export function Component10({ id, depth, className, onSelect, label = 'Component 10', initialMode = Mode10.Compact }: Component10Props) {
  const [mode, setMode] = useState<Mode10>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems10(455, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode10.Compact ? Mode10.Expanded : Mode10.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode10.Hidden) return null;

  return (
    <section className={classNames('component-10', className, mode === Mode10.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode10.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component31 id={id + '-31'} depth={depth + 1} onSelect={onSelect} />
        <Component32 id={id + '-32'} depth={depth + 1} onSelect={onSelect} />
        <Component33 id={id + '-33'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
