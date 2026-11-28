import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4039 } from '../c40/c4039';
import { Component4040 } from '../c40/c4040';
import { Component4041 } from '../c40/c4041';

interface Item1346<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1346 { Compact, Expanded, Hidden }

export interface Component1346Props extends BaseProps {
  label?: string;
  initialMode?: Mode1346;
  children?: ReactNode;
}

function computeItems1346(seed: number, size: number): Item1346[] {
  const items: Item1346[] = [];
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

export function Component1346({ id, depth, className, onSelect, label = 'Component 1346', initialMode = Mode1346.Compact }: Component1346Props) {
  const [mode, setMode] = useState<Mode1346>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1346(786, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1346.Compact ? Mode1346.Expanded : Mode1346.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1346.Hidden) return null;

  return (
    <section className={classNames('component-1346', className, mode === Mode1346.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1346.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4039 id={id + '-4039'} depth={depth + 1} onSelect={onSelect} />
        <Component4040 id={id + '-4040'} depth={depth + 1} onSelect={onSelect} />
        <Component4041 id={id + '-4041'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
