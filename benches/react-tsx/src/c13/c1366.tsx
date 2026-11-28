import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4099 } from '../c40/c4099';
import { Component4100 } from '../c41/c4100';
import { Component4101 } from '../c41/c4101';

interface Item1366<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1366 { Compact, Expanded, Hidden }

export interface Component1366Props extends BaseProps {
  label?: string;
  initialMode?: Mode1366;
  children?: ReactNode;
}

function computeItems1366(seed: number, size: number): Item1366[] {
  const items: Item1366[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 576) % 997 });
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

export function Component1366({ id, depth, className, onSelect, label = 'Component 1366', initialMode = Mode1366.Compact }: Component1366Props) {
  const [mode, setMode] = useState<Mode1366>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1366(576, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1366.Compact ? Mode1366.Expanded : Mode1366.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1366.Hidden) return null;

  return (
    <section className={classNames('component-1366', className, mode === Mode1366.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1366.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4099 id={id + '-4099'} depth={depth + 1} onSelect={onSelect} />
        <Component4100 id={id + '-4100'} depth={depth + 1} onSelect={onSelect} />
        <Component4101 id={id + '-4101'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
