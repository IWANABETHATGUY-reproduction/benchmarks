import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component889 } from '../c8/c889';
import { Component890 } from '../c8/c890';
import { Component891 } from '../c8/c891';

interface Item296<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode296 { Compact, Expanded, Hidden }

export interface Component296Props extends BaseProps {
  label?: string;
  initialMode?: Mode296;
  children?: ReactNode;
}

function computeItems296(seed: number, size: number): Item296[] {
  const items: Item296[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 568) % 997 });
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

export function Component296({ id, depth, className, onSelect, label = 'Component 296', initialMode = Mode296.Compact }: Component296Props) {
  const [mode, setMode] = useState<Mode296>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems296(568, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode296.Compact ? Mode296.Expanded : Mode296.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode296.Hidden) return null;

  return (
    <section className={classNames('component-296', className, mode === Mode296.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode296.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component889 id={id + '-889'} depth={depth + 1} onSelect={onSelect} />
        <Component890 id={id + '-890'} depth={depth + 1} onSelect={onSelect} />
        <Component891 id={id + '-891'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
