import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1015 } from '../c10/c1015';
import { Component1016 } from '../c10/c1016';
import { Component1017 } from '../c10/c1017';

interface Item338<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode338 { Compact, Expanded, Hidden }

export interface Component338Props extends BaseProps {
  label?: string;
  initialMode?: Mode338;
  children?: ReactNode;
}

function computeItems338(seed: number, size: number): Item338[] {
  const items: Item338[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 909) % 997 });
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

export function Component338({ id, depth, className, onSelect, label = 'Component 338', initialMode = Mode338.Compact }: Component338Props) {
  const [mode, setMode] = useState<Mode338>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems338(909, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode338.Compact ? Mode338.Expanded : Mode338.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode338.Hidden) return null;

  return (
    <section className={classNames('component-338', className, mode === Mode338.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode338.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1015 id={id + '-1015'} depth={depth + 1} onSelect={onSelect} />
        <Component1016 id={id + '-1016'} depth={depth + 1} onSelect={onSelect} />
        <Component1017 id={id + '-1017'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
