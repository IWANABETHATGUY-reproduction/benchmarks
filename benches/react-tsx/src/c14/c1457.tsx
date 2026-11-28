import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4372 } from '../c43/c4372';
import { Component4373 } from '../c43/c4373';
import { Component4374 } from '../c43/c4374';

interface Item1457<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1457 { Compact, Expanded, Hidden }

export interface Component1457Props extends BaseProps {
  label?: string;
  initialMode?: Mode1457;
  children?: ReactNode;
}

function computeItems1457(seed: number, size: number): Item1457[] {
  const items: Item1457[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 786) % 997 });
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

export function Component1457({ id, depth, className, onSelect, label = 'Component 1457', initialMode = Mode1457.Compact }: Component1457Props) {
  const [mode, setMode] = useState<Mode1457>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1457(786, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1457.Compact ? Mode1457.Expanded : Mode1457.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1457.Hidden) return null;

  return (
    <section className={classNames('component-1457', className, mode === Mode1457.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1457.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4372 id={id + '-4372'} depth={depth + 1} onSelect={onSelect} />
        <Component4373 id={id + '-4373'} depth={depth + 1} onSelect={onSelect} />
        <Component4374 id={id + '-4374'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
