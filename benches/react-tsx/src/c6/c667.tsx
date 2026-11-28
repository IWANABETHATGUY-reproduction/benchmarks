import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2002 } from '../c20/c2002';
import { Component2003 } from '../c20/c2003';
import { Component2004 } from '../c20/c2004';

interface Item667<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode667 { Compact, Expanded, Hidden }

export interface Component667Props extends BaseProps {
  label?: string;
  initialMode?: Mode667;
  children?: ReactNode;
}

function computeItems667(seed: number, size: number): Item667[] {
  const items: Item667[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 665) % 997 });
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

export function Component667({ id, depth, className, onSelect, label = 'Component 667', initialMode = Mode667.Compact }: Component667Props) {
  const [mode, setMode] = useState<Mode667>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems667(665, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode667.Compact ? Mode667.Expanded : Mode667.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode667.Hidden) return null;

  return (
    <section className={classNames('component-667', className, mode === Mode667.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode667.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2002 id={id + '-2002'} depth={depth + 1} onSelect={onSelect} />
        <Component2003 id={id + '-2003'} depth={depth + 1} onSelect={onSelect} />
        <Component2004 id={id + '-2004'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
