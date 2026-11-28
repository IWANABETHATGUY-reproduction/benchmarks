import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component976 } from '../c9/c976';
import { Component977 } from '../c9/c977';
import { Component978 } from '../c9/c978';

interface Item325<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode325 { Compact, Expanded, Hidden }

export interface Component325Props extends BaseProps {
  label?: string;
  initialMode?: Mode325;
  children?: ReactNode;
}

function computeItems325(seed: number, size: number): Item325[] {
  const items: Item325[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 937) % 997 });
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

export function Component325({ id, depth, className, onSelect, label = 'Component 325', initialMode = Mode325.Compact }: Component325Props) {
  const [mode, setMode] = useState<Mode325>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems325(937, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode325.Compact ? Mode325.Expanded : Mode325.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode325.Hidden) return null;

  return (
    <section className={classNames('component-325', className, mode === Mode325.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode325.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component976 id={id + '-976'} depth={depth + 1} onSelect={onSelect} />
        <Component977 id={id + '-977'} depth={depth + 1} onSelect={onSelect} />
        <Component978 id={id + '-978'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
