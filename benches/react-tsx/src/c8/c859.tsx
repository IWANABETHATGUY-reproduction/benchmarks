import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2578 } from '../c25/c2578';
import { Component2579 } from '../c25/c2579';
import { Component2580 } from '../c25/c2580';

interface Item859<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode859 { Compact, Expanded, Hidden }

export interface Component859Props extends BaseProps {
  label?: string;
  initialMode?: Mode859;
  children?: ReactNode;
}

function computeItems859(seed: number, size: number): Item859[] {
  const items: Item859[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 266) % 997 });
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

export function Component859({ id, depth, className, onSelect, label = 'Component 859', initialMode = Mode859.Compact }: Component859Props) {
  const [mode, setMode] = useState<Mode859>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems859(266, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode859.Compact ? Mode859.Expanded : Mode859.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode859.Hidden) return null;

  return (
    <section className={classNames('component-859', className, mode === Mode859.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode859.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2578 id={id + '-2578'} depth={depth + 1} onSelect={onSelect} />
        <Component2579 id={id + '-2579'} depth={depth + 1} onSelect={onSelect} />
        <Component2580 id={id + '-2580'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
