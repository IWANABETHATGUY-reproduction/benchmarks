import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1084 } from '../c10/c1084';
import { Component1085 } from '../c10/c1085';
import { Component1086 } from '../c10/c1086';

interface Item361<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode361 { Compact, Expanded, Hidden }

export interface Component361Props extends BaseProps {
  label?: string;
  initialMode?: Mode361;
  children?: ReactNode;
}

function computeItems361(seed: number, size: number): Item361[] {
  const items: Item361[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 538) % 997 });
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

export function Component361({ id, depth, className, onSelect, label = 'Component 361', initialMode = Mode361.Compact }: Component361Props) {
  const [mode, setMode] = useState<Mode361>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems361(538, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode361.Compact ? Mode361.Expanded : Mode361.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode361.Hidden) return null;

  return (
    <section className={classNames('component-361', className, mode === Mode361.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode361.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1084 id={id + '-1084'} depth={depth + 1} onSelect={onSelect} />
        <Component1085 id={id + '-1085'} depth={depth + 1} onSelect={onSelect} />
        <Component1086 id={id + '-1086'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
