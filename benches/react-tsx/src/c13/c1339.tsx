import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4018 } from '../c40/c4018';
import { Component4019 } from '../c40/c4019';
import { Component4020 } from '../c40/c4020';

interface Item1339<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1339 { Compact, Expanded, Hidden }

export interface Component1339Props extends BaseProps {
  label?: string;
  initialMode?: Mode1339;
  children?: ReactNode;
}

function computeItems1339(seed: number, size: number): Item1339[] {
  const items: Item1339[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 492) % 997 });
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

export function Component1339({ id, depth, className, onSelect, label = 'Component 1339', initialMode = Mode1339.Compact }: Component1339Props) {
  const [mode, setMode] = useState<Mode1339>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1339(492, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1339.Compact ? Mode1339.Expanded : Mode1339.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1339.Hidden) return null;

  return (
    <section className={classNames('component-1339', className, mode === Mode1339.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1339.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4018 id={id + '-4018'} depth={depth + 1} onSelect={onSelect} />
        <Component4019 id={id + '-4019'} depth={depth + 1} onSelect={onSelect} />
        <Component4020 id={id + '-4020'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
