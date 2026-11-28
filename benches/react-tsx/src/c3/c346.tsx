import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1039 } from '../c10/c1039';
import { Component1040 } from '../c10/c1040';
import { Component1041 } from '../c10/c1041';

interface Item346<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode346 { Compact, Expanded, Hidden }

export interface Component346Props extends BaseProps {
  label?: string;
  initialMode?: Mode346;
  children?: ReactNode;
}

function computeItems346(seed: number, size: number): Item346[] {
  const items: Item346[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 367) % 997 });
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

export function Component346({ id, depth, className, onSelect, label = 'Component 346', initialMode = Mode346.Compact }: Component346Props) {
  const [mode, setMode] = useState<Mode346>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems346(367, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode346.Compact ? Mode346.Expanded : Mode346.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode346.Hidden) return null;

  return (
    <section className={classNames('component-346', className, mode === Mode346.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode346.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1039 id={id + '-1039'} depth={depth + 1} onSelect={onSelect} />
        <Component1040 id={id + '-1040'} depth={depth + 1} onSelect={onSelect} />
        <Component1041 id={id + '-1041'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
