import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2734 } from '../c27/c2734';
import { Component2735 } from '../c27/c2735';
import { Component2736 } from '../c27/c2736';

interface Item911<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode911 { Compact, Expanded, Hidden }

export interface Component911Props extends BaseProps {
  label?: string;
  initialMode?: Mode911;
  children?: ReactNode;
}

function computeItems911(seed: number, size: number): Item911[] {
  const items: Item911[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 734) % 997 });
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

export function Component911({ id, depth, className, onSelect, label = 'Component 911', initialMode = Mode911.Compact }: Component911Props) {
  const [mode, setMode] = useState<Mode911>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems911(734, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode911.Compact ? Mode911.Expanded : Mode911.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode911.Hidden) return null;

  return (
    <section className={classNames('component-911', className, mode === Mode911.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode911.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2734 id={id + '-2734'} depth={depth + 1} onSelect={onSelect} />
        <Component2735 id={id + '-2735'} depth={depth + 1} onSelect={onSelect} />
        <Component2736 id={id + '-2736'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
