import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4117 } from '../c41/c4117';
import { Component4118 } from '../c41/c4118';
import { Component4119 } from '../c41/c4119';

interface Item1372<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1372 { Compact, Expanded, Hidden }

export interface Component1372Props extends BaseProps {
  label?: string;
  initialMode?: Mode1372;
  children?: ReactNode;
}

function computeItems1372(seed: number, size: number): Item1372[] {
  const items: Item1372[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 446) % 997 });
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

export function Component1372({ id, depth, className, onSelect, label = 'Component 1372', initialMode = Mode1372.Compact }: Component1372Props) {
  const [mode, setMode] = useState<Mode1372>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1372(446, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1372.Compact ? Mode1372.Expanded : Mode1372.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1372.Hidden) return null;

  return (
    <section className={classNames('component-1372', className, mode === Mode1372.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1372.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4117 id={id + '-4117'} depth={depth + 1} onSelect={onSelect} />
        <Component4118 id={id + '-4118'} depth={depth + 1} onSelect={onSelect} />
        <Component4119 id={id + '-4119'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
