import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4465 } from '../c44/c4465';
import { Component4466 } from '../c44/c4466';
import { Component4467 } from '../c44/c4467';

interface Item1488<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1488 { Compact, Expanded, Hidden }

export interface Component1488Props extends BaseProps {
  label?: string;
  initialMode?: Mode1488;
  children?: ReactNode;
}

function computeItems1488(seed: number, size: number): Item1488[] {
  const items: Item1488[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 725) % 997 });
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

export function Component1488({ id, depth, className, onSelect, label = 'Component 1488', initialMode = Mode1488.Compact }: Component1488Props) {
  const [mode, setMode] = useState<Mode1488>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1488(725, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1488.Compact ? Mode1488.Expanded : Mode1488.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1488.Hidden) return null;

  return (
    <section className={classNames('component-1488', className, mode === Mode1488.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1488.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4465 id={id + '-4465'} depth={depth + 1} onSelect={onSelect} />
        <Component4466 id={id + '-4466'} depth={depth + 1} onSelect={onSelect} />
        <Component4467 id={id + '-4467'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
