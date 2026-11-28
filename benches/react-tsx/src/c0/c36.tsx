import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component109 } from '../c1/c109';
import { Component110 } from '../c1/c110';
import { Component111 } from '../c1/c111';

interface Item36<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode36 { Compact, Expanded, Hidden }

export interface Component36Props extends BaseProps {
  label?: string;
  initialMode?: Mode36;
  children?: ReactNode;
}

function computeItems36(seed: number, size: number): Item36[] {
  const items: Item36[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 239) % 997 });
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

export function Component36({ id, depth, className, onSelect, label = 'Component 36', initialMode = Mode36.Compact }: Component36Props) {
  const [mode, setMode] = useState<Mode36>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems36(239, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode36.Compact ? Mode36.Expanded : Mode36.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode36.Hidden) return null;

  return (
    <section className={classNames('component-36', className, mode === Mode36.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode36.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component109 id={id + '-109'} depth={depth + 1} onSelect={onSelect} />
        <Component110 id={id + '-110'} depth={depth + 1} onSelect={onSelect} />
        <Component111 id={id + '-111'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
