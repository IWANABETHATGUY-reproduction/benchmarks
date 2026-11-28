import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2458 } from '../c24/c2458';
import { Component2459 } from '../c24/c2459';
import { Component2460 } from '../c24/c2460';

interface Item819<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode819 { Compact, Expanded, Hidden }

export interface Component819Props extends BaseProps {
  label?: string;
  initialMode?: Mode819;
  children?: ReactNode;
}

function computeItems819(seed: number, size: number): Item819[] {
  const items: Item819[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 322) % 997 });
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

export function Component819({ id, depth, className, onSelect, label = 'Component 819', initialMode = Mode819.Compact }: Component819Props) {
  const [mode, setMode] = useState<Mode819>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems819(322, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode819.Compact ? Mode819.Expanded : Mode819.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode819.Hidden) return null;

  return (
    <section className={classNames('component-819', className, mode === Mode819.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode819.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2458 id={id + '-2458'} depth={depth + 1} onSelect={onSelect} />
        <Component2459 id={id + '-2459'} depth={depth + 1} onSelect={onSelect} />
        <Component2460 id={id + '-2460'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
