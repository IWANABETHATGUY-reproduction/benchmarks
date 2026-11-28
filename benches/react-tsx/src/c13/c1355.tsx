import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4066 } from '../c40/c4066';
import { Component4067 } from '../c40/c4067';
import { Component4068 } from '../c40/c4068';

interface Item1355<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1355 { Compact, Expanded, Hidden }

export interface Component1355Props extends BaseProps {
  label?: string;
  initialMode?: Mode1355;
  children?: ReactNode;
}

function computeItems1355(seed: number, size: number): Item1355[] {
  const items: Item1355[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 223) % 997 });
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

export function Component1355({ id, depth, className, onSelect, label = 'Component 1355', initialMode = Mode1355.Compact }: Component1355Props) {
  const [mode, setMode] = useState<Mode1355>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1355(223, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1355.Compact ? Mode1355.Expanded : Mode1355.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1355.Hidden) return null;

  return (
    <section className={classNames('component-1355', className, mode === Mode1355.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1355.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4066 id={id + '-4066'} depth={depth + 1} onSelect={onSelect} />
        <Component4067 id={id + '-4067'} depth={depth + 1} onSelect={onSelect} />
        <Component4068 id={id + '-4068'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
