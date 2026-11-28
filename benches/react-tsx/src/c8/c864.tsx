import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2593 } from '../c25/c2593';
import { Component2594 } from '../c25/c2594';
import { Component2595 } from '../c25/c2595';

interface Item864<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode864 { Compact, Expanded, Hidden }

export interface Component864Props extends BaseProps {
  label?: string;
  initialMode?: Mode864;
  children?: ReactNode;
}

function computeItems864(seed: number, size: number): Item864[] {
  const items: Item864[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 277) % 997 });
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

export function Component864({ id, depth, className, onSelect, label = 'Component 864', initialMode = Mode864.Compact }: Component864Props) {
  const [mode, setMode] = useState<Mode864>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems864(277, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode864.Compact ? Mode864.Expanded : Mode864.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode864.Hidden) return null;

  return (
    <section className={classNames('component-864', className, mode === Mode864.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode864.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2593 id={id + '-2593'} depth={depth + 1} onSelect={onSelect} />
        <Component2594 id={id + '-2594'} depth={depth + 1} onSelect={onSelect} />
        <Component2595 id={id + '-2595'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
