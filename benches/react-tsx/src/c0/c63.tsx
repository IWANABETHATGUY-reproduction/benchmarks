import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component190 } from '../c1/c190';
import { Component191 } from '../c1/c191';
import { Component192 } from '../c1/c192';

interface Item63<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode63 { Compact, Expanded, Hidden }

export interface Component63Props extends BaseProps {
  label?: string;
  initialMode?: Mode63;
  children?: ReactNode;
}

function computeItems63(seed: number, size: number): Item63[] {
  const items: Item63[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 39) % 997 });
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

export function Component63({ id, depth, className, onSelect, label = 'Component 63', initialMode = Mode63.Compact }: Component63Props) {
  const [mode, setMode] = useState<Mode63>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems63(39, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode63.Compact ? Mode63.Expanded : Mode63.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode63.Hidden) return null;

  return (
    <section className={classNames('component-63', className, mode === Mode63.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode63.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component190 id={id + '-190'} depth={depth + 1} onSelect={onSelect} />
        <Component191 id={id + '-191'} depth={depth + 1} onSelect={onSelect} />
        <Component192 id={id + '-192'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
