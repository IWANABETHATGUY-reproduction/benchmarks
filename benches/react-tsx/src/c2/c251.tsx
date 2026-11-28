import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component754 } from '../c7/c754';
import { Component755 } from '../c7/c755';
import { Component756 } from '../c7/c756';

interface Item251<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode251 { Compact, Expanded, Hidden }

export interface Component251Props extends BaseProps {
  label?: string;
  initialMode?: Mode251;
  children?: ReactNode;
}

function computeItems251(seed: number, size: number): Item251[] {
  const items: Item251[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 203) % 997 });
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

export function Component251({ id, depth, className, onSelect, label = 'Component 251', initialMode = Mode251.Compact }: Component251Props) {
  const [mode, setMode] = useState<Mode251>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems251(203, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode251.Compact ? Mode251.Expanded : Mode251.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode251.Hidden) return null;

  return (
    <section className={classNames('component-251', className, mode === Mode251.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode251.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component754 id={id + '-754'} depth={depth + 1} onSelect={onSelect} />
        <Component755 id={id + '-755'} depth={depth + 1} onSelect={onSelect} />
        <Component756 id={id + '-756'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
