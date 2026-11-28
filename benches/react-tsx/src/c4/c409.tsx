import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1228 } from '../c12/c1228';
import { Component1229 } from '../c12/c1229';
import { Component1230 } from '../c12/c1230';

interface Item409<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode409 { Compact, Expanded, Hidden }

export interface Component409Props extends BaseProps {
  label?: string;
  initialMode?: Mode409;
  children?: ReactNode;
}

function computeItems409(seed: number, size: number): Item409[] {
  const items: Item409[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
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

export function Component409({ id, depth, className, onSelect, label = 'Component 409', initialMode = Mode409.Compact }: Component409Props) {
  const [mode, setMode] = useState<Mode409>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems409(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode409.Compact ? Mode409.Expanded : Mode409.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode409.Hidden) return null;

  return (
    <section className={classNames('component-409', className, mode === Mode409.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode409.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1228 id={id + '-1228'} depth={depth + 1} onSelect={onSelect} />
        <Component1229 id={id + '-1229'} depth={depth + 1} onSelect={onSelect} />
        <Component1230 id={id + '-1230'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
