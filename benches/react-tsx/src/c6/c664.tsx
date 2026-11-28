import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1993 } from '../c19/c1993';
import { Component1994 } from '../c19/c1994';
import { Component1995 } from '../c19/c1995';

interface Item664<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode664 { Compact, Expanded, Hidden }

export interface Component664Props extends BaseProps {
  label?: string;
  initialMode?: Mode664;
  children?: ReactNode;
}

function computeItems664(seed: number, size: number): Item664[] {
  const items: Item664[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 780) % 997 });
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

export function Component664({ id, depth, className, onSelect, label = 'Component 664', initialMode = Mode664.Compact }: Component664Props) {
  const [mode, setMode] = useState<Mode664>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems664(780, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode664.Compact ? Mode664.Expanded : Mode664.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode664.Hidden) return null;

  return (
    <section className={classNames('component-664', className, mode === Mode664.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode664.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1993 id={id + '-1993'} depth={depth + 1} onSelect={onSelect} />
        <Component1994 id={id + '-1994'} depth={depth + 1} onSelect={onSelect} />
        <Component1995 id={id + '-1995'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
