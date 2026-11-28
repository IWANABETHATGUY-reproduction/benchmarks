import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component196 } from '../c1/c196';
import { Component197 } from '../c1/c197';
import { Component198 } from '../c1/c198';

interface Item65<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode65 { Compact, Expanded, Hidden }

export interface Component65Props extends BaseProps {
  label?: string;
  initialMode?: Mode65;
  children?: ReactNode;
}

function computeItems65(seed: number, size: number): Item65[] {
  const items: Item65[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 294) % 997 });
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

export function Component65({ id, depth, className, onSelect, label = 'Component 65', initialMode = Mode65.Compact }: Component65Props) {
  const [mode, setMode] = useState<Mode65>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems65(294, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode65.Compact ? Mode65.Expanded : Mode65.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode65.Hidden) return null;

  return (
    <section className={classNames('component-65', className, mode === Mode65.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode65.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component196 id={id + '-196'} depth={depth + 1} onSelect={onSelect} />
        <Component197 id={id + '-197'} depth={depth + 1} onSelect={onSelect} />
        <Component198 id={id + '-198'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
