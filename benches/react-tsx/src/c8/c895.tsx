import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2686 } from '../c26/c2686';
import { Component2687 } from '../c26/c2687';
import { Component2688 } from '../c26/c2688';

interface Item895<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode895 { Compact, Expanded, Hidden }

export interface Component895Props extends BaseProps {
  label?: string;
  initialMode?: Mode895;
  children?: ReactNode;
}

function computeItems895(seed: number, size: number): Item895[] {
  const items: Item895[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 471) % 997 });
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

export function Component895({ id, depth, className, onSelect, label = 'Component 895', initialMode = Mode895.Compact }: Component895Props) {
  const [mode, setMode] = useState<Mode895>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems895(471, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode895.Compact ? Mode895.Expanded : Mode895.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode895.Hidden) return null;

  return (
    <section className={classNames('component-895', className, mode === Mode895.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode895.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2686 id={id + '-2686'} depth={depth + 1} onSelect={onSelect} />
        <Component2687 id={id + '-2687'} depth={depth + 1} onSelect={onSelect} />
        <Component2688 id={id + '-2688'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
