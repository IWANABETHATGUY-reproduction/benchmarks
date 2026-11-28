import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3187 } from '../c31/c3187';
import { Component3188 } from '../c31/c3188';
import { Component3189 } from '../c31/c3189';

interface Item1062<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1062 { Compact, Expanded, Hidden }

export interface Component1062Props extends BaseProps {
  label?: string;
  initialMode?: Mode1062;
  children?: ReactNode;
}

function computeItems1062(seed: number, size: number): Item1062[] {
  const items: Item1062[] = [];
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

export function Component1062({ id, depth, className, onSelect, label = 'Component 1062', initialMode = Mode1062.Compact }: Component1062Props) {
  const [mode, setMode] = useState<Mode1062>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1062(994, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1062.Compact ? Mode1062.Expanded : Mode1062.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1062.Hidden) return null;

  return (
    <section className={classNames('component-1062', className, mode === Mode1062.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1062.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3187 id={id + '-3187'} depth={depth + 1} onSelect={onSelect} />
        <Component3188 id={id + '-3188'} depth={depth + 1} onSelect={onSelect} />
        <Component3189 id={id + '-3189'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
