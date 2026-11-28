import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2902 } from '../c29/c2902';
import { Component2903 } from '../c29/c2903';
import { Component2904 } from '../c29/c2904';

interface Item967<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode967 { Compact, Expanded, Hidden }

export interface Component967Props extends BaseProps {
  label?: string;
  initialMode?: Mode967;
  children?: ReactNode;
}

function computeItems967(seed: number, size: number): Item967[] {
  const items: Item967[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 466) % 997 });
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

export function Component967({ id, depth, className, onSelect, label = 'Component 967', initialMode = Mode967.Compact }: Component967Props) {
  const [mode, setMode] = useState<Mode967>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems967(466, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode967.Compact ? Mode967.Expanded : Mode967.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode967.Hidden) return null;

  return (
    <section className={classNames('component-967', className, mode === Mode967.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode967.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2902 id={id + '-2902'} depth={depth + 1} onSelect={onSelect} />
        <Component2903 id={id + '-2903'} depth={depth + 1} onSelect={onSelect} />
        <Component2904 id={id + '-2904'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
