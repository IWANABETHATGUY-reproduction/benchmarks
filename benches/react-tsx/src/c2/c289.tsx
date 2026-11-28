import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component868 } from '../c8/c868';
import { Component869 } from '../c8/c869';
import { Component870 } from '../c8/c870';

interface Item289<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode289 { Compact, Expanded, Hidden }

export interface Component289Props extends BaseProps {
  label?: string;
  initialMode?: Mode289;
  children?: ReactNode;
}

function computeItems289(seed: number, size: number): Item289[] {
  const items: Item289[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 179) % 997 });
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

export function Component289({ id, depth, className, onSelect, label = 'Component 289', initialMode = Mode289.Compact }: Component289Props) {
  const [mode, setMode] = useState<Mode289>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems289(179, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode289.Compact ? Mode289.Expanded : Mode289.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode289.Hidden) return null;

  return (
    <section className={classNames('component-289', className, mode === Mode289.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode289.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component868 id={id + '-868'} depth={depth + 1} onSelect={onSelect} />
        <Component869 id={id + '-869'} depth={depth + 1} onSelect={onSelect} />
        <Component870 id={id + '-870'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
