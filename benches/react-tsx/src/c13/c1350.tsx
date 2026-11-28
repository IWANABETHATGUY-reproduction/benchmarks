import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4051 } from '../c40/c4051';
import { Component4052 } from '../c40/c4052';
import { Component4053 } from '../c40/c4053';

interface Item1350<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1350 { Compact, Expanded, Hidden }

export interface Component1350Props extends BaseProps {
  label?: string;
  initialMode?: Mode1350;
  children?: ReactNode;
}

function computeItems1350(seed: number, size: number): Item1350[] {
  const items: Item1350[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 731) % 997 });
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

export function Component1350({ id, depth, className, onSelect, label = 'Component 1350', initialMode = Mode1350.Compact }: Component1350Props) {
  const [mode, setMode] = useState<Mode1350>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1350(731, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1350.Compact ? Mode1350.Expanded : Mode1350.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1350.Hidden) return null;

  return (
    <section className={classNames('component-1350', className, mode === Mode1350.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1350.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4051 id={id + '-4051'} depth={depth + 1} onSelect={onSelect} />
        <Component4052 id={id + '-4052'} depth={depth + 1} onSelect={onSelect} />
        <Component4053 id={id + '-4053'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
