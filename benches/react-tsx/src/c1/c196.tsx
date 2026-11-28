import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component589 } from '../c5/c589';
import { Component590 } from '../c5/c590';
import { Component591 } from '../c5/c591';

interface Item196<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode196 { Compact, Expanded, Hidden }

export interface Component196Props extends BaseProps {
  label?: string;
  initialMode?: Mode196;
  children?: ReactNode;
}

function computeItems196(seed: number, size: number): Item196[] {
  const items: Item196[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 83) % 997 });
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

export function Component196({ id, depth, className, onSelect, label = 'Component 196', initialMode = Mode196.Compact }: Component196Props) {
  const [mode, setMode] = useState<Mode196>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems196(83, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode196.Compact ? Mode196.Expanded : Mode196.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode196.Hidden) return null;

  return (
    <section className={classNames('component-196', className, mode === Mode196.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode196.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component589 id={id + '-589'} depth={depth + 1} onSelect={onSelect} />
        <Component590 id={id + '-590'} depth={depth + 1} onSelect={onSelect} />
        <Component591 id={id + '-591'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
