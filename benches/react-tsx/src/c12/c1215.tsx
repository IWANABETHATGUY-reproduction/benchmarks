import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3646 } from '../c36/c3646';
import { Component3647 } from '../c36/c3647';
import { Component3648 } from '../c36/c3648';

interface Item1215<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1215 { Compact, Expanded, Hidden }

export interface Component1215Props extends BaseProps {
  label?: string;
  initialMode?: Mode1215;
  children?: ReactNode;
}

function computeItems1215(seed: number, size: number): Item1215[] {
  const items: Item1215[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component1215({ id, depth, className, onSelect, label = 'Component 1215', initialMode = Mode1215.Compact }: Component1215Props) {
  const [mode, setMode] = useState<Mode1215>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1215(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1215.Compact ? Mode1215.Expanded : Mode1215.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1215.Hidden) return null;

  return (
    <section className={classNames('component-1215', className, mode === Mode1215.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1215.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3646 id={id + '-3646'} depth={depth + 1} onSelect={onSelect} />
        <Component3647 id={id + '-3647'} depth={depth + 1} onSelect={onSelect} />
        <Component3648 id={id + '-3648'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
