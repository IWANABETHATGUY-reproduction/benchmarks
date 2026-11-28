import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component505 } from '../c5/c505';
import { Component506 } from '../c5/c506';
import { Component507 } from '../c5/c507';

interface Item168<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode168 { Compact, Expanded, Hidden }

export interface Component168Props extends BaseProps {
  label?: string;
  initialMode?: Mode168;
  children?: ReactNode;
}

function computeItems168(seed: number, size: number): Item168[] {
  const items: Item168[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 648) % 997 });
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

export function Component168({ id, depth, className, onSelect, label = 'Component 168', initialMode = Mode168.Compact }: Component168Props) {
  const [mode, setMode] = useState<Mode168>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems168(648, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode168.Compact ? Mode168.Expanded : Mode168.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode168.Hidden) return null;

  return (
    <section className={classNames('component-168', className, mode === Mode168.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode168.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component505 id={id + '-505'} depth={depth + 1} onSelect={onSelect} />
        <Component506 id={id + '-506'} depth={depth + 1} onSelect={onSelect} />
        <Component507 id={id + '-507'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
