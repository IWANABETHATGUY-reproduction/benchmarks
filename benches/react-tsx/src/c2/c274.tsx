import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component823 } from '../c8/c823';
import { Component824 } from '../c8/c824';
import { Component825 } from '../c8/c825';

interface Item274<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode274 { Compact, Expanded, Hidden }

export interface Component274Props extends BaseProps {
  label?: string;
  initialMode?: Mode274;
  children?: ReactNode;
}

function computeItems274(seed: number, size: number): Item274[] {
  const items: Item274[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 156) % 997 });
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

export function Component274({ id, depth, className, onSelect, label = 'Component 274', initialMode = Mode274.Compact }: Component274Props) {
  const [mode, setMode] = useState<Mode274>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems274(156, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode274.Compact ? Mode274.Expanded : Mode274.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode274.Hidden) return null;

  return (
    <section className={classNames('component-274', className, mode === Mode274.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode274.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component823 id={id + '-823'} depth={depth + 1} onSelect={onSelect} />
        <Component824 id={id + '-824'} depth={depth + 1} onSelect={onSelect} />
        <Component825 id={id + '-825'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
