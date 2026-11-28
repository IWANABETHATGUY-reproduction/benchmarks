import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component463 } from '../c4/c463';
import { Component464 } from '../c4/c464';
import { Component465 } from '../c4/c465';

interface Item154<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode154 { Compact, Expanded, Hidden }

export interface Component154Props extends BaseProps {
  label?: string;
  initialMode?: Mode154;
  children?: ReactNode;
}

function computeItems154(seed: number, size: number): Item154[] {
  const items: Item154[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 686) % 997 });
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

export function Component154({ id, depth, className, onSelect, label = 'Component 154', initialMode = Mode154.Compact }: Component154Props) {
  const [mode, setMode] = useState<Mode154>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems154(686, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode154.Compact ? Mode154.Expanded : Mode154.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode154.Hidden) return null;

  return (
    <section className={classNames('component-154', className, mode === Mode154.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode154.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component463 id={id + '-463'} depth={depth + 1} onSelect={onSelect} />
        <Component464 id={id + '-464'} depth={depth + 1} onSelect={onSelect} />
        <Component465 id={id + '-465'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
