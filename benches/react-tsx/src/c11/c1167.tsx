import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3502 } from '../c35/c3502';
import { Component3503 } from '../c35/c3503';
import { Component3504 } from '../c35/c3504';

interface Item1167<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1167 { Compact, Expanded, Hidden }

export interface Component1167Props extends BaseProps {
  label?: string;
  initialMode?: Mode1167;
  children?: ReactNode;
}

function computeItems1167(seed: number, size: number): Item1167[] {
  const items: Item1167[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 936) % 997 });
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

export function Component1167({ id, depth, className, onSelect, label = 'Component 1167', initialMode = Mode1167.Compact }: Component1167Props) {
  const [mode, setMode] = useState<Mode1167>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1167(936, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1167.Compact ? Mode1167.Expanded : Mode1167.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1167.Hidden) return null;

  return (
    <section className={classNames('component-1167', className, mode === Mode1167.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1167.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3502 id={id + '-3502'} depth={depth + 1} onSelect={onSelect} />
        <Component3503 id={id + '-3503'} depth={depth + 1} onSelect={onSelect} />
        <Component3504 id={id + '-3504'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
