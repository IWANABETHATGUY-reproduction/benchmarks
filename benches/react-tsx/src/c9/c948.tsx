import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2845 } from '../c28/c2845';
import { Component2846 } from '../c28/c2846';
import { Component2847 } from '../c28/c2847';

interface Item948<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode948 { Compact, Expanded, Hidden }

export interface Component948Props extends BaseProps {
  label?: string;
  initialMode?: Mode948;
  children?: ReactNode;
}

function computeItems948(seed: number, size: number): Item948[] {
  const items: Item948[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 478) % 997 });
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

export function Component948({ id, depth, className, onSelect, label = 'Component 948', initialMode = Mode948.Compact }: Component948Props) {
  const [mode, setMode] = useState<Mode948>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems948(478, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode948.Compact ? Mode948.Expanded : Mode948.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode948.Hidden) return null;

  return (
    <section className={classNames('component-948', className, mode === Mode948.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode948.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2845 id={id + '-2845'} depth={depth + 1} onSelect={onSelect} />
        <Component2846 id={id + '-2846'} depth={depth + 1} onSelect={onSelect} />
        <Component2847 id={id + '-2847'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
