import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2698 } from '../c26/c2698';
import { Component2699 } from '../c26/c2699';
import { Component2700 } from '../c27/c2700';

interface Item899<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode899 { Compact, Expanded, Hidden }

export interface Component899Props extends BaseProps {
  label?: string;
  initialMode?: Mode899;
  children?: ReactNode;
}

function computeItems899(seed: number, size: number): Item899[] {
  const items: Item899[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 970) % 997 });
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

export function Component899({ id, depth, className, onSelect, label = 'Component 899', initialMode = Mode899.Compact }: Component899Props) {
  const [mode, setMode] = useState<Mode899>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems899(970, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode899.Compact ? Mode899.Expanded : Mode899.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode899.Hidden) return null;

  return (
    <section className={classNames('component-899', className, mode === Mode899.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode899.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2698 id={id + '-2698'} depth={depth + 1} onSelect={onSelect} />
        <Component2699 id={id + '-2699'} depth={depth + 1} onSelect={onSelect} />
        <Component2700 id={id + '-2700'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
