import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4957 } from '../c49/c4957';
import { Component4958 } from '../c49/c4958';
import { Component4959 } from '../c49/c4959';

interface Item1652<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1652 { Compact, Expanded, Hidden }

export interface Component1652Props extends BaseProps {
  label?: string;
  initialMode?: Mode1652;
  children?: ReactNode;
}

function computeItems1652(seed: number, size: number): Item1652[] {
  const items: Item1652[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1652({ id, depth, className, onSelect, label = 'Component 1652', initialMode = Mode1652.Compact }: Component1652Props) {
  const [mode, setMode] = useState<Mode1652>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1652(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1652.Compact ? Mode1652.Expanded : Mode1652.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1652.Hidden) return null;

  return (
    <section className={classNames('component-1652', className, mode === Mode1652.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1652.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4957 id={id + '-4957'} depth={depth + 1} onSelect={onSelect} />
        <Component4958 id={id + '-4958'} depth={depth + 1} onSelect={onSelect} />
        <Component4959 id={id + '-4959'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
