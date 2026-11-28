import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4591 } from '../c45/c4591';
import { Component4592 } from '../c45/c4592';
import { Component4593 } from '../c45/c4593';

interface Item1530<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1530 { Compact, Expanded, Hidden }

export interface Component1530Props extends BaseProps {
  label?: string;
  initialMode?: Mode1530;
  children?: ReactNode;
}

function computeItems1530(seed: number, size: number): Item1530[] {
  const items: Item1530[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 690) % 997 });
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

export function Component1530({ id, depth, className, onSelect, label = 'Component 1530', initialMode = Mode1530.Compact }: Component1530Props) {
  const [mode, setMode] = useState<Mode1530>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1530(690, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1530.Compact ? Mode1530.Expanded : Mode1530.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1530.Hidden) return null;

  return (
    <section className={classNames('component-1530', className, mode === Mode1530.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1530.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4591 id={id + '-4591'} depth={depth + 1} onSelect={onSelect} />
        <Component4592 id={id + '-4592'} depth={depth + 1} onSelect={onSelect} />
        <Component4593 id={id + '-4593'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
