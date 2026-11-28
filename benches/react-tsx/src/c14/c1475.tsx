import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4426 } from '../c44/c4426';
import { Component4427 } from '../c44/c4427';
import { Component4428 } from '../c44/c4428';

interface Item1475<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1475 { Compact, Expanded, Hidden }

export interface Component1475Props extends BaseProps {
  label?: string;
  initialMode?: Mode1475;
  children?: ReactNode;
}

function computeItems1475(seed: number, size: number): Item1475[] {
  const items: Item1475[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 731) % 997 });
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

export function Component1475({ id, depth, className, onSelect, label = 'Component 1475', initialMode = Mode1475.Compact }: Component1475Props) {
  const [mode, setMode] = useState<Mode1475>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1475(731, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1475.Compact ? Mode1475.Expanded : Mode1475.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1475.Hidden) return null;

  return (
    <section className={classNames('component-1475', className, mode === Mode1475.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1475.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4426 id={id + '-4426'} depth={depth + 1} onSelect={onSelect} />
        <Component4427 id={id + '-4427'} depth={depth + 1} onSelect={onSelect} />
        <Component4428 id={id + '-4428'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
