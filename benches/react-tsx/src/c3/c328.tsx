import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component985 } from '../c9/c985';
import { Component986 } from '../c9/c986';
import { Component987 } from '../c9/c987';

interface Item328<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode328 { Compact, Expanded, Hidden }

export interface Component328Props extends BaseProps {
  label?: string;
  initialMode?: Mode328;
  children?: ReactNode;
}

function computeItems328(seed: number, size: number): Item328[] {
  const items: Item328[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 671) % 997 });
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

export function Component328({ id, depth, className, onSelect, label = 'Component 328', initialMode = Mode328.Compact }: Component328Props) {
  const [mode, setMode] = useState<Mode328>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems328(671, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode328.Compact ? Mode328.Expanded : Mode328.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode328.Hidden) return null;

  return (
    <section className={classNames('component-328', className, mode === Mode328.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode328.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component985 id={id + '-985'} depth={depth + 1} onSelect={onSelect} />
        <Component986 id={id + '-986'} depth={depth + 1} onSelect={onSelect} />
        <Component987 id={id + '-987'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
