import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2662 } from '../c26/c2662';
import { Component2663 } from '../c26/c2663';
import { Component2664 } from '../c26/c2664';

interface Item887<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode887 { Compact, Expanded, Hidden }

export interface Component887Props extends BaseProps {
  label?: string;
  initialMode?: Mode887;
  children?: ReactNode;
}

function computeItems887(seed: number, size: number): Item887[] {
  const items: Item887[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 493) % 997 });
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

export function Component887({ id, depth, className, onSelect, label = 'Component 887', initialMode = Mode887.Compact }: Component887Props) {
  const [mode, setMode] = useState<Mode887>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems887(493, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode887.Compact ? Mode887.Expanded : Mode887.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode887.Hidden) return null;

  return (
    <section className={classNames('component-887', className, mode === Mode887.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode887.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2662 id={id + '-2662'} depth={depth + 1} onSelect={onSelect} />
        <Component2663 id={id + '-2663'} depth={depth + 1} onSelect={onSelect} />
        <Component2664 id={id + '-2664'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
