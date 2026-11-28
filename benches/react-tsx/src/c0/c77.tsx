import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component232 } from '../c2/c232';
import { Component233 } from '../c2/c233';
import { Component234 } from '../c2/c234';

interface Item77<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode77 { Compact, Expanded, Hidden }

export interface Component77Props extends BaseProps {
  label?: string;
  initialMode?: Mode77;
  children?: ReactNode;
}

function computeItems77(seed: number, size: number): Item77[] {
  const items: Item77[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 117) % 997 });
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

export function Component77({ id, depth, className, onSelect, label = 'Component 77', initialMode = Mode77.Compact }: Component77Props) {
  const [mode, setMode] = useState<Mode77>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems77(117, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode77.Compact ? Mode77.Expanded : Mode77.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode77.Hidden) return null;

  return (
    <section className={classNames('component-77', className, mode === Mode77.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode77.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component232 id={id + '-232'} depth={depth + 1} onSelect={onSelect} />
        <Component233 id={id + '-233'} depth={depth + 1} onSelect={onSelect} />
        <Component234 id={id + '-234'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
