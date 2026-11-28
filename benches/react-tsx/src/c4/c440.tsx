import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1321 } from '../c13/c1321';
import { Component1322 } from '../c13/c1322';
import { Component1323 } from '../c13/c1323';

interface Item440<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode440 { Compact, Expanded, Hidden }

export interface Component440Props extends BaseProps {
  label?: string;
  initialMode?: Mode440;
  children?: ReactNode;
}

function computeItems440(seed: number, size: number): Item440[] {
  const items: Item440[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 350) % 997 });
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

export function Component440({ id, depth, className, onSelect, label = 'Component 440', initialMode = Mode440.Compact }: Component440Props) {
  const [mode, setMode] = useState<Mode440>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems440(350, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode440.Compact ? Mode440.Expanded : Mode440.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode440.Hidden) return null;

  return (
    <section className={classNames('component-440', className, mode === Mode440.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode440.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1321 id={id + '-1321'} depth={depth + 1} onSelect={onSelect} />
        <Component1322 id={id + '-1322'} depth={depth + 1} onSelect={onSelect} />
        <Component1323 id={id + '-1323'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
