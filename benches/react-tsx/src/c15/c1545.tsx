import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4636 } from '../c46/c4636';
import { Component4637 } from '../c46/c4637';
import { Component4638 } from '../c46/c4638';

interface Item1545<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1545 { Compact, Expanded, Hidden }

export interface Component1545Props extends BaseProps {
  label?: string;
  initialMode?: Mode1545;
  children?: ReactNode;
}

function computeItems1545(seed: number, size: number): Item1545[] {
  const items: Item1545[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 270) % 997 });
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

export function Component1545({ id, depth, className, onSelect, label = 'Component 1545', initialMode = Mode1545.Compact }: Component1545Props) {
  const [mode, setMode] = useState<Mode1545>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1545(270, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1545.Compact ? Mode1545.Expanded : Mode1545.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1545.Hidden) return null;

  return (
    <section className={classNames('component-1545', className, mode === Mode1545.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1545.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4636 id={id + '-4636'} depth={depth + 1} onSelect={onSelect} />
        <Component4637 id={id + '-4637'} depth={depth + 1} onSelect={onSelect} />
        <Component4638 id={id + '-4638'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
