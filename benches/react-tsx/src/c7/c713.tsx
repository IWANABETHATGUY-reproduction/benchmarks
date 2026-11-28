import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2140 } from '../c21/c2140';
import { Component2141 } from '../c21/c2141';
import { Component2142 } from '../c21/c2142';

interface Item713<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode713 { Compact, Expanded, Hidden }

export interface Component713Props extends BaseProps {
  label?: string;
  initialMode?: Mode713;
  children?: ReactNode;
}

function computeItems713(seed: number, size: number): Item713[] {
  const items: Item713[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 181) % 997 });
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

export function Component713({ id, depth, className, onSelect, label = 'Component 713', initialMode = Mode713.Compact }: Component713Props) {
  const [mode, setMode] = useState<Mode713>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems713(181, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode713.Compact ? Mode713.Expanded : Mode713.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode713.Hidden) return null;

  return (
    <section className={classNames('component-713', className, mode === Mode713.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode713.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2140 id={id + '-2140'} depth={depth + 1} onSelect={onSelect} />
        <Component2141 id={id + '-2141'} depth={depth + 1} onSelect={onSelect} />
        <Component2142 id={id + '-2142'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
