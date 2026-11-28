import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2995 } from '../c29/c2995';
import { Component2996 } from '../c29/c2996';
import { Component2997 } from '../c29/c2997';

interface Item998<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode998 { Compact, Expanded, Hidden }

export interface Component998Props extends BaseProps {
  label?: string;
  initialMode?: Mode998;
  children?: ReactNode;
}

function computeItems998(seed: number, size: number): Item998[] {
  const items: Item998[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 526) % 997 });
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

export function Component998({ id, depth, className, onSelect, label = 'Component 998', initialMode = Mode998.Compact }: Component998Props) {
  const [mode, setMode] = useState<Mode998>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems998(526, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode998.Compact ? Mode998.Expanded : Mode998.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode998.Hidden) return null;

  return (
    <section className={classNames('component-998', className, mode === Mode998.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode998.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2995 id={id + '-2995'} depth={depth + 1} onSelect={onSelect} />
        <Component2996 id={id + '-2996'} depth={depth + 1} onSelect={onSelect} />
        <Component2997 id={id + '-2997'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
