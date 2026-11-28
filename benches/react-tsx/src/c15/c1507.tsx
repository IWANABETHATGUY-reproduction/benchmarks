import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4522 } from '../c45/c4522';
import { Component4523 } from '../c45/c4523';
import { Component4524 } from '../c45/c4524';

interface Item1507<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1507 { Compact, Expanded, Hidden }

export interface Component1507Props extends BaseProps {
  label?: string;
  initialMode?: Mode1507;
  children?: ReactNode;
}

function computeItems1507(seed: number, size: number): Item1507[] {
  const items: Item1507[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 867) % 997 });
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

export function Component1507({ id, depth, className, onSelect, label = 'Component 1507', initialMode = Mode1507.Compact }: Component1507Props) {
  const [mode, setMode] = useState<Mode1507>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1507(867, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1507.Compact ? Mode1507.Expanded : Mode1507.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1507.Hidden) return null;

  return (
    <section className={classNames('component-1507', className, mode === Mode1507.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1507.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4522 id={id + '-4522'} depth={depth + 1} onSelect={onSelect} />
        <Component4523 id={id + '-4523'} depth={depth + 1} onSelect={onSelect} />
        <Component4524 id={id + '-4524'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
