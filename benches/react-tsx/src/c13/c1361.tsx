import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4084 } from '../c40/c4084';
import { Component4085 } from '../c40/c4085';
import { Component4086 } from '../c40/c4086';

interface Item1361<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1361 { Compact, Expanded, Hidden }

export interface Component1361Props extends BaseProps {
  label?: string;
  initialMode?: Mode1361;
  children?: ReactNode;
}

function computeItems1361(seed: number, size: number): Item1361[] {
  const items: Item1361[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 539) % 997 });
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

export function Component1361({ id, depth, className, onSelect, label = 'Component 1361', initialMode = Mode1361.Compact }: Component1361Props) {
  const [mode, setMode] = useState<Mode1361>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1361(539, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1361.Compact ? Mode1361.Expanded : Mode1361.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1361.Hidden) return null;

  return (
    <section className={classNames('component-1361', className, mode === Mode1361.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1361.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4084 id={id + '-4084'} depth={depth + 1} onSelect={onSelect} />
        <Component4085 id={id + '-4085'} depth={depth + 1} onSelect={onSelect} />
        <Component4086 id={id + '-4086'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
