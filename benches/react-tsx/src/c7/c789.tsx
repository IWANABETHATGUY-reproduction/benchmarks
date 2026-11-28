import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2368 } from '../c23/c2368';
import { Component2369 } from '../c23/c2369';
import { Component2370 } from '../c23/c2370';

interface Item789<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode789 { Compact, Expanded, Hidden }

export interface Component789Props extends BaseProps {
  label?: string;
  initialMode?: Mode789;
  children?: ReactNode;
}

function computeItems789(seed: number, size: number): Item789[] {
  const items: Item789[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 15) % 997 });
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

export function Component789({ id, depth, className, onSelect, label = 'Component 789', initialMode = Mode789.Compact }: Component789Props) {
  const [mode, setMode] = useState<Mode789>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems789(15, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode789.Compact ? Mode789.Expanded : Mode789.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode789.Hidden) return null;

  return (
    <section className={classNames('component-789', className, mode === Mode789.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode789.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2368 id={id + '-2368'} depth={depth + 1} onSelect={onSelect} />
        <Component2369 id={id + '-2369'} depth={depth + 1} onSelect={onSelect} />
        <Component2370 id={id + '-2370'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
