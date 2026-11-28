import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4453 } from '../c44/c4453';
import { Component4454 } from '../c44/c4454';
import { Component4455 } from '../c44/c4455';

interface Item1484<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1484 { Compact, Expanded, Hidden }

export interface Component1484Props extends BaseProps {
  label?: string;
  initialMode?: Mode1484;
  children?: ReactNode;
}

function computeItems1484(seed: number, size: number): Item1484[] {
  const items: Item1484[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 240) % 997 });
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

export function Component1484({ id, depth, className, onSelect, label = 'Component 1484', initialMode = Mode1484.Compact }: Component1484Props) {
  const [mode, setMode] = useState<Mode1484>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1484(240, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1484.Compact ? Mode1484.Expanded : Mode1484.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1484.Hidden) return null;

  return (
    <section className={classNames('component-1484', className, mode === Mode1484.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1484.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4453 id={id + '-4453'} depth={depth + 1} onSelect={onSelect} />
        <Component4454 id={id + '-4454'} depth={depth + 1} onSelect={onSelect} />
        <Component4455 id={id + '-4455'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
