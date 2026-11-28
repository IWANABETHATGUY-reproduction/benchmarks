import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component733 } from '../c7/c733';
import { Component734 } from '../c7/c734';
import { Component735 } from '../c7/c735';

interface Item244<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode244 { Compact, Expanded, Hidden }

export interface Component244Props extends BaseProps {
  label?: string;
  initialMode?: Mode244;
  children?: ReactNode;
}

function computeItems244(seed: number, size: number): Item244[] {
  const items: Item244[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 686) % 997 });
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

export function Component244({ id, depth, className, onSelect, label = 'Component 244', initialMode = Mode244.Compact }: Component244Props) {
  const [mode, setMode] = useState<Mode244>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems244(686, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode244.Compact ? Mode244.Expanded : Mode244.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode244.Hidden) return null;

  return (
    <section className={classNames('component-244', className, mode === Mode244.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode244.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component733 id={id + '-733'} depth={depth + 1} onSelect={onSelect} />
        <Component734 id={id + '-734'} depth={depth + 1} onSelect={onSelect} />
        <Component735 id={id + '-735'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
