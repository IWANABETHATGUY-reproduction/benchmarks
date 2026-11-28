import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2629 } from '../c26/c2629';
import { Component2630 } from '../c26/c2630';
import { Component2631 } from '../c26/c2631';

interface Item876<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode876 { Compact, Expanded, Hidden }

export interface Component876Props extends BaseProps {
  label?: string;
  initialMode?: Mode876;
  children?: ReactNode;
}

function computeItems876(seed: number, size: number): Item876[] {
  const items: Item876[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 317) % 997 });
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

export function Component876({ id, depth, className, onSelect, label = 'Component 876', initialMode = Mode876.Compact }: Component876Props) {
  const [mode, setMode] = useState<Mode876>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems876(317, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode876.Compact ? Mode876.Expanded : Mode876.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode876.Hidden) return null;

  return (
    <section className={classNames('component-876', className, mode === Mode876.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode876.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2629 id={id + '-2629'} depth={depth + 1} onSelect={onSelect} />
        <Component2630 id={id + '-2630'} depth={depth + 1} onSelect={onSelect} />
        <Component2631 id={id + '-2631'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
