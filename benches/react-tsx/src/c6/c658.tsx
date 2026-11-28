import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1975 } from '../c19/c1975';
import { Component1976 } from '../c19/c1976';
import { Component1977 } from '../c19/c1977';

interface Item658<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode658 { Compact, Expanded, Hidden }

export interface Component658Props extends BaseProps {
  label?: string;
  initialMode?: Mode658;
  children?: ReactNode;
}

function computeItems658(seed: number, size: number): Item658[] {
  const items: Item658[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 994) % 997 });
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

export function Component658({ id, depth, className, onSelect, label = 'Component 658', initialMode = Mode658.Compact }: Component658Props) {
  const [mode, setMode] = useState<Mode658>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems658(994, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode658.Compact ? Mode658.Expanded : Mode658.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode658.Hidden) return null;

  return (
    <section className={classNames('component-658', className, mode === Mode658.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode658.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1975 id={id + '-1975'} depth={depth + 1} onSelect={onSelect} />
        <Component1976 id={id + '-1976'} depth={depth + 1} onSelect={onSelect} />
        <Component1977 id={id + '-1977'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
