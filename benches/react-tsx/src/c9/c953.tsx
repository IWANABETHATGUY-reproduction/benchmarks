import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2860 } from '../c28/c2860';
import { Component2861 } from '../c28/c2861';
import { Component2862 } from '../c28/c2862';

interface Item953<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode953 { Compact, Expanded, Hidden }

export interface Component953Props extends BaseProps {
  label?: string;
  initialMode?: Mode953;
  children?: ReactNode;
}

function computeItems953(seed: number, size: number): Item953[] {
  const items: Item953[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 304) % 997 });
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

export function Component953({ id, depth, className, onSelect, label = 'Component 953', initialMode = Mode953.Compact }: Component953Props) {
  const [mode, setMode] = useState<Mode953>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems953(304, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode953.Compact ? Mode953.Expanded : Mode953.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode953.Hidden) return null;

  return (
    <section className={classNames('component-953', className, mode === Mode953.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode953.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2860 id={id + '-2860'} depth={depth + 1} onSelect={onSelect} />
        <Component2861 id={id + '-2861'} depth={depth + 1} onSelect={onSelect} />
        <Component2862 id={id + '-2862'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
