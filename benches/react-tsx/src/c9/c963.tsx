import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2890 } from '../c28/c2890';
import { Component2891 } from '../c28/c2891';
import { Component2892 } from '../c28/c2892';

interface Item963<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode963 { Compact, Expanded, Hidden }

export interface Component963Props extends BaseProps {
  label?: string;
  initialMode?: Mode963;
  children?: ReactNode;
}

function computeItems963(seed: number, size: number): Item963[] {
  const items: Item963[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 480) % 997 });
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

export function Component963({ id, depth, className, onSelect, label = 'Component 963', initialMode = Mode963.Compact }: Component963Props) {
  const [mode, setMode] = useState<Mode963>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems963(480, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode963.Compact ? Mode963.Expanded : Mode963.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode963.Hidden) return null;

  return (
    <section className={classNames('component-963', className, mode === Mode963.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode963.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2890 id={id + '-2890'} depth={depth + 1} onSelect={onSelect} />
        <Component2891 id={id + '-2891'} depth={depth + 1} onSelect={onSelect} />
        <Component2892 id={id + '-2892'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
