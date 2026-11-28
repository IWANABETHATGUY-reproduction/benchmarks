import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2212 } from '../c22/c2212';
import { Component2213 } from '../c22/c2213';
import { Component2214 } from '../c22/c2214';

interface Item737<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode737 { Compact, Expanded, Hidden }

export interface Component737Props extends BaseProps {
  label?: string;
  initialMode?: Mode737;
  children?: ReactNode;
}

function computeItems737(seed: number, size: number): Item737[] {
  const items: Item737[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 989) % 997 });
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

export function Component737({ id, depth, className, onSelect, label = 'Component 737', initialMode = Mode737.Compact }: Component737Props) {
  const [mode, setMode] = useState<Mode737>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems737(989, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode737.Compact ? Mode737.Expanded : Mode737.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode737.Hidden) return null;

  return (
    <section className={classNames('component-737', className, mode === Mode737.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode737.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2212 id={id + '-2212'} depth={depth + 1} onSelect={onSelect} />
        <Component2213 id={id + '-2213'} depth={depth + 1} onSelect={onSelect} />
        <Component2214 id={id + '-2214'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
