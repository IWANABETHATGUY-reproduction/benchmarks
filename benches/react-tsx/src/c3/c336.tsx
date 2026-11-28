import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1009 } from '../c10/c1009';
import { Component1010 } from '../c10/c1010';
import { Component1011 } from '../c10/c1011';

interface Item336<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode336 { Compact, Expanded, Hidden }

export interface Component336Props extends BaseProps {
  label?: string;
  initialMode?: Mode336;
  children?: ReactNode;
}

function computeItems336(seed: number, size: number): Item336[] {
  const items: Item336[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 915) % 997 });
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

export function Component336({ id, depth, className, onSelect, label = 'Component 336', initialMode = Mode336.Compact }: Component336Props) {
  const [mode, setMode] = useState<Mode336>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems336(915, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode336.Compact ? Mode336.Expanded : Mode336.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode336.Hidden) return null;

  return (
    <section className={classNames('component-336', className, mode === Mode336.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode336.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1009 id={id + '-1009'} depth={depth + 1} onSelect={onSelect} />
        <Component1010 id={id + '-1010'} depth={depth + 1} onSelect={onSelect} />
        <Component1011 id={id + '-1011'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
