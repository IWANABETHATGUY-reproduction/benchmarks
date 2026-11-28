import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3589 } from '../c35/c3589';
import { Component3590 } from '../c35/c3590';
import { Component3591 } from '../c35/c3591';

interface Item1196<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1196 { Compact, Expanded, Hidden }

export interface Component1196Props extends BaseProps {
  label?: string;
  initialMode?: Mode1196;
  children?: ReactNode;
}

function computeItems1196(seed: number, size: number): Item1196[] {
  const items: Item1196[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 495) % 997 });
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

export function Component1196({ id, depth, className, onSelect, label = 'Component 1196', initialMode = Mode1196.Compact }: Component1196Props) {
  const [mode, setMode] = useState<Mode1196>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1196(495, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1196.Compact ? Mode1196.Expanded : Mode1196.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1196.Hidden) return null;

  return (
    <section className={classNames('component-1196', className, mode === Mode1196.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1196.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3589 id={id + '-3589'} depth={depth + 1} onSelect={onSelect} />
        <Component3590 id={id + '-3590'} depth={depth + 1} onSelect={onSelect} />
        <Component3591 id={id + '-3591'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
