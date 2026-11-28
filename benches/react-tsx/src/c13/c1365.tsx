import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4096 } from '../c40/c4096';
import { Component4097 } from '../c40/c4097';
import { Component4098 } from '../c40/c4098';

interface Item1365<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1365 { Compact, Expanded, Hidden }

export interface Component1365Props extends BaseProps {
  label?: string;
  initialMode?: Mode1365;
  children?: ReactNode;
}

function computeItems1365(seed: number, size: number): Item1365[] {
  const items: Item1365[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 253) % 997 });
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

export function Component1365({ id, depth, className, onSelect, label = 'Component 1365', initialMode = Mode1365.Compact }: Component1365Props) {
  const [mode, setMode] = useState<Mode1365>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1365(253, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1365.Compact ? Mode1365.Expanded : Mode1365.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1365.Hidden) return null;

  return (
    <section className={classNames('component-1365', className, mode === Mode1365.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1365.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4096 id={id + '-4096'} depth={depth + 1} onSelect={onSelect} />
        <Component4097 id={id + '-4097'} depth={depth + 1} onSelect={onSelect} />
        <Component4098 id={id + '-4098'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
