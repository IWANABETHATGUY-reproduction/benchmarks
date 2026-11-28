import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component643 } from '../c6/c643';
import { Component644 } from '../c6/c644';
import { Component645 } from '../c6/c645';

interface Item214<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode214 { Compact, Expanded, Hidden }

export interface Component214Props extends BaseProps {
  label?: string;
  initialMode?: Mode214;
  children?: ReactNode;
}

function computeItems214(seed: number, size: number): Item214[] {
  const items: Item214[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 624) % 997 });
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

export function Component214({ id, depth, className, onSelect, label = 'Component 214', initialMode = Mode214.Compact }: Component214Props) {
  const [mode, setMode] = useState<Mode214>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems214(624, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode214.Compact ? Mode214.Expanded : Mode214.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode214.Hidden) return null;

  return (
    <section className={classNames('component-214', className, mode === Mode214.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode214.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component643 id={id + '-643'} depth={depth + 1} onSelect={onSelect} />
        <Component644 id={id + '-644'} depth={depth + 1} onSelect={onSelect} />
        <Component645 id={id + '-645'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
