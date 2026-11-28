import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4555 } from '../c45/c4555';
import { Component4556 } from '../c45/c4556';
import { Component4557 } from '../c45/c4557';

interface Item1518<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1518 { Compact, Expanded, Hidden }

export interface Component1518Props extends BaseProps {
  label?: string;
  initialMode?: Mode1518;
  children?: ReactNode;
}

function computeItems1518(seed: number, size: number): Item1518[] {
  const items: Item1518[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 426) % 997 });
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

export function Component1518({ id, depth, className, onSelect, label = 'Component 1518', initialMode = Mode1518.Compact }: Component1518Props) {
  const [mode, setMode] = useState<Mode1518>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1518(426, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1518.Compact ? Mode1518.Expanded : Mode1518.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1518.Hidden) return null;

  return (
    <section className={classNames('component-1518', className, mode === Mode1518.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1518.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4555 id={id + '-4555'} depth={depth + 1} onSelect={onSelect} />
        <Component4556 id={id + '-4556'} depth={depth + 1} onSelect={onSelect} />
        <Component4557 id={id + '-4557'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
