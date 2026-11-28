import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2269 } from '../c22/c2269';
import { Component2270 } from '../c22/c2270';
import { Component2271 } from '../c22/c2271';

interface Item756<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode756 { Compact, Expanded, Hidden }

export interface Component756Props extends BaseProps {
  label?: string;
  initialMode?: Mode756;
  children?: ReactNode;
}

function computeItems756(seed: number, size: number): Item756[] {
  const items: Item756[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 127) % 997 });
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

export function Component756({ id, depth, className, onSelect, label = 'Component 756', initialMode = Mode756.Compact }: Component756Props) {
  const [mode, setMode] = useState<Mode756>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems756(127, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode756.Compact ? Mode756.Expanded : Mode756.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode756.Hidden) return null;

  return (
    <section className={classNames('component-756', className, mode === Mode756.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode756.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2269 id={id + '-2269'} depth={depth + 1} onSelect={onSelect} />
        <Component2270 id={id + '-2270'} depth={depth + 1} onSelect={onSelect} />
        <Component2271 id={id + '-2271'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
