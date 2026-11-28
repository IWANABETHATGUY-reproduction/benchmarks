import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4093 } from '../c40/c4093';
import { Component4094 } from '../c40/c4094';
import { Component4095 } from '../c40/c4095';

interface Item1364<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1364 { Compact, Expanded, Hidden }

export interface Component1364Props extends BaseProps {
  label?: string;
  initialMode?: Mode1364;
  children?: ReactNode;
}

function computeItems1364(seed: number, size: number): Item1364[] {
  const items: Item1364[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 124) % 997 });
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

export function Component1364({ id, depth, className, onSelect, label = 'Component 1364', initialMode = Mode1364.Compact }: Component1364Props) {
  const [mode, setMode] = useState<Mode1364>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1364(124, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1364.Compact ? Mode1364.Expanded : Mode1364.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1364.Hidden) return null;

  return (
    <section className={classNames('component-1364', className, mode === Mode1364.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1364.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4093 id={id + '-4093'} depth={depth + 1} onSelect={onSelect} />
        <Component4094 id={id + '-4094'} depth={depth + 1} onSelect={onSelect} />
        <Component4095 id={id + '-4095'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
