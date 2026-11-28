import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2635 } from '../c26/c2635';
import { Component2636 } from '../c26/c2636';
import { Component2637 } from '../c26/c2637';

interface Item878<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode878 { Compact, Expanded, Hidden }

export interface Component878Props extends BaseProps {
  label?: string;
  initialMode?: Mode878;
  children?: ReactNode;
}

function computeItems878(seed: number, size: number): Item878[] {
  const items: Item878[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 166) % 997 });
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

export function Component878({ id, depth, className, onSelect, label = 'Component 878', initialMode = Mode878.Compact }: Component878Props) {
  const [mode, setMode] = useState<Mode878>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems878(166, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode878.Compact ? Mode878.Expanded : Mode878.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode878.Hidden) return null;

  return (
    <section className={classNames('component-878', className, mode === Mode878.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode878.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2635 id={id + '-2635'} depth={depth + 1} onSelect={onSelect} />
        <Component2636 id={id + '-2636'} depth={depth + 1} onSelect={onSelect} />
        <Component2637 id={id + '-2637'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
