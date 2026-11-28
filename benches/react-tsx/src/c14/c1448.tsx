import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4345 } from '../c43/c4345';
import { Component4346 } from '../c43/c4346';
import { Component4347 } from '../c43/c4347';

interface Item1448<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1448 { Compact, Expanded, Hidden }

export interface Component1448Props extends BaseProps {
  label?: string;
  initialMode?: Mode1448;
  children?: ReactNode;
}

function computeItems1448(seed: number, size: number): Item1448[] {
  const items: Item1448[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 175) % 997 });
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

export function Component1448({ id, depth, className, onSelect, label = 'Component 1448', initialMode = Mode1448.Compact }: Component1448Props) {
  const [mode, setMode] = useState<Mode1448>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1448(175, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1448.Compact ? Mode1448.Expanded : Mode1448.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1448.Hidden) return null;

  return (
    <section className={classNames('component-1448', className, mode === Mode1448.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1448.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4345 id={id + '-4345'} depth={depth + 1} onSelect={onSelect} />
        <Component4346 id={id + '-4346'} depth={depth + 1} onSelect={onSelect} />
        <Component4347 id={id + '-4347'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
