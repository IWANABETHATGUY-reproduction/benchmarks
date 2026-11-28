import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component736 } from '../c7/c736';
import { Component737 } from '../c7/c737';
import { Component738 } from '../c7/c738';

interface Item245<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode245 { Compact, Expanded, Hidden }

export interface Component245Props extends BaseProps {
  label?: string;
  initialMode?: Mode245;
  children?: ReactNode;
}

function computeItems245(seed: number, size: number): Item245[] {
  const items: Item245[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 861) % 997 });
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

export function Component245({ id, depth, className, onSelect, label = 'Component 245', initialMode = Mode245.Compact }: Component245Props) {
  const [mode, setMode] = useState<Mode245>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems245(861, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode245.Compact ? Mode245.Expanded : Mode245.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode245.Hidden) return null;

  return (
    <section className={classNames('component-245', className, mode === Mode245.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode245.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component736 id={id + '-736'} depth={depth + 1} onSelect={onSelect} />
        <Component737 id={id + '-737'} depth={depth + 1} onSelect={onSelect} />
        <Component738 id={id + '-738'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
