import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component301 } from '../c3/c301';
import { Component302 } from '../c3/c302';
import { Component303 } from '../c3/c303';

interface Item100<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode100 { Compact, Expanded, Hidden }

export interface Component100Props extends BaseProps {
  label?: string;
  initialMode?: Mode100;
  children?: ReactNode;
}

function computeItems100(seed: number, size: number): Item100[] {
  const items: Item100[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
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

export function Component100({ id, depth, className, onSelect, label = 'Component 100', initialMode = Mode100.Compact }: Component100Props) {
  const [mode, setMode] = useState<Mode100>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems100(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode100.Compact ? Mode100.Expanded : Mode100.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode100.Hidden) return null;

  return (
    <section className={classNames('component-100', className, mode === Mode100.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode100.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component301 id={id + '-301'} depth={depth + 1} onSelect={onSelect} />
        <Component302 id={id + '-302'} depth={depth + 1} onSelect={onSelect} />
        <Component303 id={id + '-303'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
