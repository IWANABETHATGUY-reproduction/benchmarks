import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component982 } from '../c9/c982';
import { Component983 } from '../c9/c983';
import { Component984 } from '../c9/c984';

interface Item327<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode327 { Compact, Expanded, Hidden }

export interface Component327Props extends BaseProps {
  label?: string;
  initialMode?: Mode327;
  children?: ReactNode;
}

function computeItems327(seed: number, size: number): Item327[] {
  const items: Item327[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 407) % 997 });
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

export function Component327({ id, depth, className, onSelect, label = 'Component 327', initialMode = Mode327.Compact }: Component327Props) {
  const [mode, setMode] = useState<Mode327>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems327(407, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode327.Compact ? Mode327.Expanded : Mode327.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode327.Hidden) return null;

  return (
    <section className={classNames('component-327', className, mode === Mode327.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode327.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component982 id={id + '-982'} depth={depth + 1} onSelect={onSelect} />
        <Component983 id={id + '-983'} depth={depth + 1} onSelect={onSelect} />
        <Component984 id={id + '-984'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
