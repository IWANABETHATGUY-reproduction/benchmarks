import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1702 } from '../c17/c1702';
import { Component1703 } from '../c17/c1703';
import { Component1704 } from '../c17/c1704';

interface Item567<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode567 { Compact, Expanded, Hidden }

export interface Component567Props extends BaseProps {
  label?: string;
  initialMode?: Mode567;
  children?: ReactNode;
}

function computeItems567(seed: number, size: number): Item567[] {
  const items: Item567[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 788) % 997 });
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

export function Component567({ id, depth, className, onSelect, label = 'Component 567', initialMode = Mode567.Compact }: Component567Props) {
  const [mode, setMode] = useState<Mode567>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems567(788, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode567.Compact ? Mode567.Expanded : Mode567.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode567.Hidden) return null;

  return (
    <section className={classNames('component-567', className, mode === Mode567.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode567.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1702 id={id + '-1702'} depth={depth + 1} onSelect={onSelect} />
        <Component1703 id={id + '-1703'} depth={depth + 1} onSelect={onSelect} />
        <Component1704 id={id + '-1704'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
