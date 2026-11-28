import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4213 } from '../c42/c4213';
import { Component4214 } from '../c42/c4214';
import { Component4215 } from '../c42/c4215';

interface Item1404<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1404 { Compact, Expanded, Hidden }

export interface Component1404Props extends BaseProps {
  label?: string;
  initialMode?: Mode1404;
  children?: ReactNode;
}

function computeItems1404(seed: number, size: number): Item1404[] {
  const items: Item1404[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 736) % 997 });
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

export function Component1404({ id, depth, className, onSelect, label = 'Component 1404', initialMode = Mode1404.Compact }: Component1404Props) {
  const [mode, setMode] = useState<Mode1404>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1404(736, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1404.Compact ? Mode1404.Expanded : Mode1404.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1404.Hidden) return null;

  return (
    <section className={classNames('component-1404', className, mode === Mode1404.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1404.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4213 id={id + '-4213'} depth={depth + 1} onSelect={onSelect} />
        <Component4214 id={id + '-4214'} depth={depth + 1} onSelect={onSelect} />
        <Component4215 id={id + '-4215'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
