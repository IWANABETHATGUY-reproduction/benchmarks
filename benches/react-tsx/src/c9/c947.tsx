import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2842 } from '../c28/c2842';
import { Component2843 } from '../c28/c2843';
import { Component2844 } from '../c28/c2844';

interface Item947<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode947 { Compact, Expanded, Hidden }

export interface Component947Props extends BaseProps {
  label?: string;
  initialMode?: Mode947;
  children?: ReactNode;
}

function computeItems947(seed: number, size: number): Item947[] {
  const items: Item947[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 432) % 997 });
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

export function Component947({ id, depth, className, onSelect, label = 'Component 947', initialMode = Mode947.Compact }: Component947Props) {
  const [mode, setMode] = useState<Mode947>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems947(432, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode947.Compact ? Mode947.Expanded : Mode947.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode947.Hidden) return null;

  return (
    <section className={classNames('component-947', className, mode === Mode947.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode947.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2842 id={id + '-2842'} depth={depth + 1} onSelect={onSelect} />
        <Component2843 id={id + '-2843'} depth={depth + 1} onSelect={onSelect} />
        <Component2844 id={id + '-2844'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
