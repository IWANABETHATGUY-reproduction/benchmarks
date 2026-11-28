import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4459 } from '../c44/c4459';
import { Component4460 } from '../c44/c4460';
import { Component4461 } from '../c44/c4461';

interface Item1486<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1486 { Compact, Expanded, Hidden }

export interface Component1486Props extends BaseProps {
  label?: string;
  initialMode?: Mode1486;
  children?: ReactNode;
}

function computeItems1486(seed: number, size: number): Item1486[] {
  const items: Item1486[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 960) % 997 });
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

export function Component1486({ id, depth, className, onSelect, label = 'Component 1486', initialMode = Mode1486.Compact }: Component1486Props) {
  const [mode, setMode] = useState<Mode1486>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1486(960, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1486.Compact ? Mode1486.Expanded : Mode1486.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1486.Hidden) return null;

  return (
    <section className={classNames('component-1486', className, mode === Mode1486.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1486.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4459 id={id + '-4459'} depth={depth + 1} onSelect={onSelect} />
        <Component4460 id={id + '-4460'} depth={depth + 1} onSelect={onSelect} />
        <Component4461 id={id + '-4461'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
