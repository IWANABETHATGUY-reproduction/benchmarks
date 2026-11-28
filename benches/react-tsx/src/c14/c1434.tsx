import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4303 } from '../c43/c4303';
import { Component4304 } from '../c43/c4304';
import { Component4305 } from '../c43/c4305';

interface Item1434<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1434 { Compact, Expanded, Hidden }

export interface Component1434Props extends BaseProps {
  label?: string;
  initialMode?: Mode1434;
  children?: ReactNode;
}

function computeItems1434(seed: number, size: number): Item1434[] {
  const items: Item1434[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 645) % 997 });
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

export function Component1434({ id, depth, className, onSelect, label = 'Component 1434', initialMode = Mode1434.Compact }: Component1434Props) {
  const [mode, setMode] = useState<Mode1434>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1434(645, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1434.Compact ? Mode1434.Expanded : Mode1434.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1434.Hidden) return null;

  return (
    <section className={classNames('component-1434', className, mode === Mode1434.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1434.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4303 id={id + '-4303'} depth={depth + 1} onSelect={onSelect} />
        <Component4304 id={id + '-4304'} depth={depth + 1} onSelect={onSelect} />
        <Component4305 id={id + '-4305'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
