import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1564 } from '../c15/c1564';
import { Component1565 } from '../c15/c1565';
import { Component1566 } from '../c15/c1566';

interface Item521<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode521 { Compact, Expanded, Hidden }

export interface Component521Props extends BaseProps {
  label?: string;
  initialMode?: Mode521;
  children?: ReactNode;
}

function computeItems521(seed: number, size: number): Item521[] {
  const items: Item521[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 724) % 997 });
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

export function Component521({ id, depth, className, onSelect, label = 'Component 521', initialMode = Mode521.Compact }: Component521Props) {
  const [mode, setMode] = useState<Mode521>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems521(724, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode521.Compact ? Mode521.Expanded : Mode521.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode521.Hidden) return null;

  return (
    <section className={classNames('component-521', className, mode === Mode521.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode521.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1564 id={id + '-1564'} depth={depth + 1} onSelect={onSelect} />
        <Component1565 id={id + '-1565'} depth={depth + 1} onSelect={onSelect} />
        <Component1566 id={id + '-1566'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
