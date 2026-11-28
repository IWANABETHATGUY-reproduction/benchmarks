import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4882 } from '../c48/c4882';
import { Component4883 } from '../c48/c4883';
import { Component4884 } from '../c48/c4884';

interface Item1627<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1627 { Compact, Expanded, Hidden }

export interface Component1627Props extends BaseProps {
  label?: string;
  initialMode?: Mode1627;
  children?: ReactNode;
}

function computeItems1627(seed: number, size: number): Item1627[] {
  const items: Item1627[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 174) % 997 });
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

export function Component1627({ id, depth, className, onSelect, label = 'Component 1627', initialMode = Mode1627.Compact }: Component1627Props) {
  const [mode, setMode] = useState<Mode1627>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1627(174, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1627.Compact ? Mode1627.Expanded : Mode1627.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1627.Hidden) return null;

  return (
    <section className={classNames('component-1627', className, mode === Mode1627.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1627.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4882 id={id + '-4882'} depth={depth + 1} onSelect={onSelect} />
        <Component4883 id={id + '-4883'} depth={depth + 1} onSelect={onSelect} />
        <Component4884 id={id + '-4884'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
