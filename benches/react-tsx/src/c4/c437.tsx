import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1312 } from '../c13/c1312';
import { Component1313 } from '../c13/c1313';
import { Component1314 } from '../c13/c1314';

interface Item437<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode437 { Compact, Expanded, Hidden }

export interface Component437Props extends BaseProps {
  label?: string;
  initialMode?: Mode437;
  children?: ReactNode;
}

function computeItems437(seed: number, size: number): Item437[] {
  const items: Item437[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 352) % 997 });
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

export function Component437({ id, depth, className, onSelect, label = 'Component 437', initialMode = Mode437.Compact }: Component437Props) {
  const [mode, setMode] = useState<Mode437>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems437(352, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode437.Compact ? Mode437.Expanded : Mode437.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode437.Hidden) return null;

  return (
    <section className={classNames('component-437', className, mode === Mode437.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode437.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1312 id={id + '-1312'} depth={depth + 1} onSelect={onSelect} />
        <Component1313 id={id + '-1313'} depth={depth + 1} onSelect={onSelect} />
        <Component1314 id={id + '-1314'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
