import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4090 } from '../c40/c4090';
import { Component4091 } from '../c40/c4091';
import { Component4092 } from '../c40/c4092';

interface Item1363<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1363 { Compact, Expanded, Hidden }

export interface Component1363Props extends BaseProps {
  label?: string;
  initialMode?: Mode1363;
  children?: ReactNode;
}

function computeItems1363(seed: number, size: number): Item1363[] {
  const items: Item1363[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 79) % 997 });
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

export function Component1363({ id, depth, className, onSelect, label = 'Component 1363', initialMode = Mode1363.Compact }: Component1363Props) {
  const [mode, setMode] = useState<Mode1363>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1363(79, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1363.Compact ? Mode1363.Expanded : Mode1363.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1363.Hidden) return null;

  return (
    <section className={classNames('component-1363', className, mode === Mode1363.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1363.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4090 id={id + '-4090'} depth={depth + 1} onSelect={onSelect} />
        <Component4091 id={id + '-4091'} depth={depth + 1} onSelect={onSelect} />
        <Component4092 id={id + '-4092'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
