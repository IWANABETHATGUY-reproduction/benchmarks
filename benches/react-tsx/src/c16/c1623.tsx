import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4870 } from '../c48/c4870';
import { Component4871 } from '../c48/c4871';
import { Component4872 } from '../c48/c4872';

interface Item1623<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1623 { Compact, Expanded, Hidden }

export interface Component1623Props extends BaseProps {
  label?: string;
  initialMode?: Mode1623;
  children?: ReactNode;
}

function computeItems1623(seed: number, size: number): Item1623[] {
  const items: Item1623[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 984) % 997 });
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

export function Component1623({ id, depth, className, onSelect, label = 'Component 1623', initialMode = Mode1623.Compact }: Component1623Props) {
  const [mode, setMode] = useState<Mode1623>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1623(984, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1623.Compact ? Mode1623.Expanded : Mode1623.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1623.Hidden) return null;

  return (
    <section className={classNames('component-1623', className, mode === Mode1623.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1623.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4870 id={id + '-4870'} depth={depth + 1} onSelect={onSelect} />
        <Component4871 id={id + '-4871'} depth={depth + 1} onSelect={onSelect} />
        <Component4872 id={id + '-4872'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
