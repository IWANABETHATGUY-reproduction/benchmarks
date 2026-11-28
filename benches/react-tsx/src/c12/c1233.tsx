import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3700 } from '../c37/c3700';
import { Component3701 } from '../c37/c3701';
import { Component3702 } from '../c37/c3702';

interface Item1233<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1233 { Compact, Expanded, Hidden }

export interface Component1233Props extends BaseProps {
  label?: string;
  initialMode?: Mode1233;
  children?: ReactNode;
}

function computeItems1233(seed: number, size: number): Item1233[] {
  const items: Item1233[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 786) % 997 });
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

export function Component1233({ id, depth, className, onSelect, label = 'Component 1233', initialMode = Mode1233.Compact }: Component1233Props) {
  const [mode, setMode] = useState<Mode1233>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1233(786, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1233.Compact ? Mode1233.Expanded : Mode1233.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1233.Hidden) return null;

  return (
    <section className={classNames('component-1233', className, mode === Mode1233.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1233.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3700 id={id + '-3700'} depth={depth + 1} onSelect={onSelect} />
        <Component3701 id={id + '-3701'} depth={depth + 1} onSelect={onSelect} />
        <Component3702 id={id + '-3702'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
