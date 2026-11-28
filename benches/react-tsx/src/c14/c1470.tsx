import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4411 } from '../c44/c4411';
import { Component4412 } from '../c44/c4412';
import { Component4413 } from '../c44/c4413';

interface Item1470<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1470 { Compact, Expanded, Hidden }

export interface Component1470Props extends BaseProps {
  label?: string;
  initialMode?: Mode1470;
  children?: ReactNode;
}

function computeItems1470(seed: number, size: number): Item1470[] {
  const items: Item1470[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 703) % 997 });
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

export function Component1470({ id, depth, className, onSelect, label = 'Component 1470', initialMode = Mode1470.Compact }: Component1470Props) {
  const [mode, setMode] = useState<Mode1470>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1470(703, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1470.Compact ? Mode1470.Expanded : Mode1470.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1470.Hidden) return null;

  return (
    <section className={classNames('component-1470', className, mode === Mode1470.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1470.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4411 id={id + '-4411'} depth={depth + 1} onSelect={onSelect} />
        <Component4412 id={id + '-4412'} depth={depth + 1} onSelect={onSelect} />
        <Component4413 id={id + '-4413'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
