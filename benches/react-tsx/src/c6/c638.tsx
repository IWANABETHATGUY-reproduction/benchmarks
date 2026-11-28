import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1915 } from '../c19/c1915';
import { Component1916 } from '../c19/c1916';
import { Component1917 } from '../c19/c1917';

interface Item638<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode638 { Compact, Expanded, Hidden }

export interface Component638Props extends BaseProps {
  label?: string;
  initialMode?: Mode638;
  children?: ReactNode;
}

function computeItems638(seed: number, size: number): Item638[] {
  const items: Item638[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 326) % 997 });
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

export function Component638({ id, depth, className, onSelect, label = 'Component 638', initialMode = Mode638.Compact }: Component638Props) {
  const [mode, setMode] = useState<Mode638>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems638(326, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode638.Compact ? Mode638.Expanded : Mode638.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode638.Hidden) return null;

  return (
    <section className={classNames('component-638', className, mode === Mode638.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode638.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1915 id={id + '-1915'} depth={depth + 1} onSelect={onSelect} />
        <Component1916 id={id + '-1916'} depth={depth + 1} onSelect={onSelect} />
        <Component1917 id={id + '-1917'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
